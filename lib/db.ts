import "server-only";
import { PrismaClient } from "@prisma/client"
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DATABASE_URL

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({ adapter })

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

// For testing purposes, allow global injection
if (process.env.NODE_ENV === 'test') {
  if (!(global as any).mockPrisma) {
    (global as any).mockPrisma = prisma;
  }
}

export const db = (process.env.NODE_ENV === 'test' && (global as any).mockPrisma) 
  ? (global as any).mockPrisma 
  : (globalForPrisma.prisma || prisma);

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db
