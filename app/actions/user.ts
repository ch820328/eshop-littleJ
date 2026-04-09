"use server"

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { UserRole } from "@prisma/client"
import { revalidatePath } from "next/cache"

export async function updateUserRole(userId: string, role: UserRole) {
    const session = await auth()
    
    if (session?.user?.role !== "ADMIN") {
        throw new Error("Unauthorized")
    }

    await db.user.update({
        where: { id: userId },
        data: { role }
    })

    revalidatePath("/admin/users")
}

export async function deleteUser(userId: string) {
    const session = await auth()
    
    if (session?.user?.role !== "ADMIN") {
        throw new Error("Unauthorized")
    }

    // Don't allow deleting yourself
    if (session.user.id === userId) {
        throw new Error("Cannot delete own account")
    }

    await db.user.delete({
        where: { id: userId }
    })

    revalidatePath("/admin/users")
}
