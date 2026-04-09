"use server"

import { db } from "@/lib/db";
import "server-only";
import { redis } from "@/lib/redis";
import { calculateFinalPrice } from "@/lib/pricing";
import { uploadAndResizeProductImage } from "@/lib/upload";
import { revalidatePath } from "next/cache";
import { unlink } from "fs/promises";
import { join } from "path";

const CACHE_TTL = 3600; // 1 hour
const UPLOAD_DIR = join(process.cwd(), "public");

/**
 * Fetch all products with Redis caching.
 */
export async function getProducts() {
  try {
    const cacheKey = "products:all";
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const products = await db.product.findMany({
      orderBy: { createdAt: 'desc' }
    });

    await redis.set(cacheKey, JSON.stringify(products), "EX", CACHE_TTL);
    return products;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

/**
 * Fetch a single product by ID with caching.
 */
export async function getProductById(id: string) {
  try {
    const cacheKey = `product:${id}`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const product = await db.product.findUnique({
      where: { id }
    });

    if (product) {
      await redis.set(cacheKey, JSON.stringify(product), "EX", CACHE_TTL);
    }

    return product;
  } catch (error) {
    console.error(`Failed to fetch product ${id}:`, error);
    return null;
  }
}

/**
 * Admin: Create a new product.
 */
export async function createProduct(prevState: any, formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const sku = formData.get("sku") as string;
    const originalPrice = parseFloat(formData.get("originalPrice") as string);
    const memberPrice = parseFloat(formData.get("memberPrice") as string);
    const currentStock = parseInt(formData.get("currentStock") as string);
    const description = formData.get("description") as string;
    const isCustomizable = formData.get("isCustomizable") === "true";
    const imageFile = formData.get("image") as File;

    let imageUrl = null;
    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadAndResizeProductImage(imageFile);
    }

    const product = await db.product.create({
      data: {
        name,
        sku,
        originalPrice,
        memberPrice,
        currentStock,
        description,
        isCustomizable,
        imageUrl,
      }
    });

    await redis.del("products:all");
    revalidatePath("/products");
    revalidatePath("/admin/products");

    return { success: true, product };
  } catch (error: any) {
    console.error("Failed to create product:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Update an existing product.
 */
export async function updateProduct(id: string, prevState: any, formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const sku = formData.get("sku") as string;
    const originalPrice = parseFloat(formData.get("originalPrice") as string);
    const memberPrice = parseFloat(formData.get("memberPrice") as string);
    const currentStock = parseInt(formData.get("currentStock") as string);
    const description = formData.get("description") as string;
    const isCustomizable = formData.get("isCustomizable") === "true";
    const imageFile = formData.get("image") as File;

    const existingProduct = await db.product.findUnique({ where: { id } });
    if (!existingProduct) throw new Error("Product not found");

    let imageUrl = existingProduct.imageUrl;
    
    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadAndResizeProductImage(imageFile);
      if (existingProduct.imageUrl?.startsWith("/uploads/")) {
        try {
          await unlink(join(UPLOAD_DIR, existingProduct.imageUrl));
        } catch (e) {
          console.warn("Failed to delete old image:", e);
        }
      }
    }

    const product = await db.product.update({
      where: { id },
      data: {
        name,
        sku,
        originalPrice,
        memberPrice,
        currentStock,
        description,
        isCustomizable,
        imageUrl,
      }
    });

    await redis.del("products:all");
    await redis.del(`product:${id}`);
    revalidatePath("/products");
    revalidatePath("/admin/products");

    return { success: true, product };
  } catch (error: any) {
    console.error("Failed to update product:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Admin: Delete a product.
 */
export async function deleteProduct(id: string) {
  try {
    const product = await db.product.findUnique({ where: { id } });
    if (!product) throw new Error("Product not found");

    if (product.imageUrl?.startsWith("/uploads/")) {
      try {
        await unlink(join(UPLOAD_DIR, product.imageUrl));
      } catch (e) {
        console.warn("Failed to delete image file:", e);
      }
    }

    await db.product.delete({ where: { id } });

    await redis.del("products:all");
    await redis.del(`product:${id}`);
    revalidatePath("/products");
    revalidatePath("/admin/products");

    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete product:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Helper to calculate custom price.
 */
export async function calculateCustomPrice(basePrice: number, customization: { text?: string, hasImage?: boolean }) {
  const addons = [];
  if (customization.text) addons.push({ type: 'engraving', price: 50 });
  if (customization.hasImage) addons.push({ type: 'image', price: 100 });

  return calculateFinalPrice(basePrice, 0, "Standard", addons);
}
