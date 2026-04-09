import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"
import Credentials from "next-auth/providers/credentials"
import * as bcrypt from "bcryptjs"
import { UserRole } from "@prisma/client"


export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(db) as any,
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            authorize: async (credentials) => {
                const { email, password } = credentials || {}
                if (!email || !password) return null

                const user = await db.user.findUnique({
                    where: { email: email as string }
                })

                if (!user || !user.passwordHash) return null

                const isValid = await bcrypt.compare(password as string, user.passwordHash)
                if (!isValid) return null

                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            },
        }),
    ],
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub
                session.user.role = token.role as UserRole
            }
            return session
        },
        async jwt({ token, user }) {
            if (user) {
                token.sub = user.id
                token.role = user.role
            }
            return token
        }
    }
})
