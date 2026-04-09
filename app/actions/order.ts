"use server"

import "server-only";
import { db } from "../../lib/db";
import { calculateFinalPrice } from "../../lib/pricing";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

interface OrderItemInput {
  productId: string;
  quantity: number;
  version?: number;
  engravingData?: {
      text?: string;
      [key: string]: any;
  };
}

interface OrderShippingAddress {
    firstName: string;
    lastName: string;
    address: string;
    phone: string;
    [key: string]: any;
}

/**
 * Creates an order with Optimistic Locking for inventory management.
 */
export async function createOrder(
  userId: string | null, 
  items: OrderItemInput[], 
  shippingAddress: OrderShippingAddress, 
  idempotencyKey: string
) {
  try {
    const result = await db.$transaction(async (tx: Prisma.TransactionClient) => {
      // 1. Idempotency check
      const existingOrder = await tx.order.findUnique({
        where: { idempotencyKey }
      });
      if (existingOrder) return existingOrder;

      let totalAmount = new Prisma.Decimal(0);
      const orderItemsToCreate = [];

      for (const item of items) {
        // 2. Load latest product data
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (!product) throw new Error(`Product ${item.productId} not found`);
        if (product.currentStock < item.quantity) {
          throw new Error(`Product ${product.name} is out of stock`);
        }

        // 3. ATOMIC UPDATE with version check (Optimistic Locking)
        const updateResult = await tx.product.updateMany({
          where: {
            id: item.productId,
            version: item.version, 
          },
          data: {
            currentStock: { decrement: item.quantity },
            version: { increment: 1 },
          }
        });

        if (updateResult.count === 0) {
          throw new Error(`Inventory changed for ${product.name}. Please refresh and try again.`);
        }

        const finalPrice = calculateFinalPrice(
          product.originalPrice, 
          product.memberPrice, 
          "Standard"
        );

        totalAmount = totalAmount.add(new Prisma.Decimal(finalPrice).mul(item.quantity));

        orderItemsToCreate.push({
          productId: item.productId,
          quantity: item.quantity,
          priceAtPurchase: finalPrice,
          engravingData: (item.engravingData as any) || {},
        });
      }

      // 4. Create final Order
      return await tx.order.create({
        data: {
          userId,
          status: "PENDING_PAYMENT",
          finalAmount: totalAmount,
          shippingAddress: shippingAddress as unknown as Prisma.InputJsonValue,
          idempotencyKey,
          orderItems: {
            create: orderItemsToCreate
          }
        },
        include: {
          orderItems: true
        }
      });
    });

    return { success: true, order: result };
  } catch (error: any) {
    console.error("Order Creation Failed:", error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Fetch all orders.
 */
export async function getOrders() {
  try {
    return await db.order.findMany({
      include: {
        orderItems: {
          include: {
            product: true
          }
        },
        user: true
      },
      orderBy: { createdAt: 'desc' }
    });
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return [];
  }
}

/**
 * Admin: Update order status.
 */
export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const order = await db.order.update({
      where: { id: orderId },
      data: { status }
    });

    revalidatePath("/admin/orders");
    return { success: true, order };
  } catch (error: any) {
    console.error("Failed to update order status:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Update payment proof for an order.
 */
export async function updateOrderPayment(orderId: string, paymentInfo: any) {
  try {
    const order = await db.order.update({
      where: { id: orderId },
      data: { 
        paymentDetails: paymentInfo,
        status: 'PAYMENT_SUBMITTED' 
      }
    });

    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/admin/orders");
    return { success: true, order };
  } catch (error: any) {
    console.error("Failed to update payment info:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch Admin Dashboard Stats.
 */
export async function getAdminStats() {
  try {
    const [totalOrders, pendingPayments, totalProducts, outOfStock] = await Promise.all([
      db.order.count(),
      db.order.count({ where: { status: 'PENDING_PAYMENT' } }),
      db.product.count(),
      db.product.findMany({ 
          where: { currentStock: 0 }, 
          select: { name: true, sku: true } 
      })
    ]);

    const orders = await db.order.findMany({
      select: { finalAmount: true }
    });
    
    const revenue = orders.reduce((acc, curr) => acc + Number(curr.finalAmount), 0);

    return {
      revenue,
      totalOrders,
      pendingPayments,
      totalProducts,
      outOfStock
    };
  } catch (error) {
    console.error("Failed to fetch admin stats:", error);
    return null;
  }
}

/**
 * Fetch a single order.
 */
export async function getOrder(orderId: string) {
  try {
    return await db.order.findUnique({
      where: { id: orderId },
      include: {
        orderItems: {
          include: {
            product: true
          }
        },
        user: true
      }
    });
  } catch (error) {
    console.error("Failed to fetch order:", error);
    return null;
  }
}
