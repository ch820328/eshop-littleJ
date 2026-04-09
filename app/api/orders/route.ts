import { auth } from "@/auth"
import { createOrder } from "@/app/actions/order"
import { NextResponse } from "next/server"
import { v4 as uuidv4 } from 'uuid'

export async function POST(req: Request) {
    try {
        const session = await auth()
        const body = await req.json()
        const { items, shippingAddress, total } = body

        if (!items || items.length === 0) {
            return new NextResponse("No items in order", { status: 400 })
        }

        // Generate a random idempotency key for this request 
        // In real apps, frontend should pass this.
        const idempotencyKey = uuidv4()

        const result = await createOrder(
            session?.user?.id || null,
            items.map((it: any) => ({
                productId: it.id,
                quantity: it.quantity,
                version: it.version,
                engravingData: it.customization || {}
            })),
            shippingAddress,
            idempotencyKey
        )

        if (!result.success) {
            return new NextResponse(result.error || "Failed to create order", { status: 400 })
        }

        return NextResponse.json(result.order)
    } catch (error) {
        console.error("[ORDER_POST]", error)
        return new NextResponse("Internal Error", { status: 500 })
    }
}

