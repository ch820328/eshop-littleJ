import { PrismaClient, UserRole } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Clean existing data
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()
  await prisma.session.deleteMany()
  await prisma.account.deleteMany()
  await prisma.user.deleteMany()

  // Create Sample Products
  const products = [
    {
      name: 'Premium Silver Baby Spoon',
      sku: 'SPOON-SIL-01',
      description: 'Hand-crafted sterling silver spoon, perfectly weighted for your little one\'s first bites. Can be engraved with a date, name, or special message.',
      originalPrice: 150.00,
      memberPrice: 125.00,
      currentStock: 100,
      isCustomizable: true,
      version: 1,
    },
    {
      name: 'Gold Heart Locket',
      sku: 'LOCKET-GOLD-01',
      description: 'A timeless 14k gold heart locket that opens to hold two precious photos. Elegant surfacing allows for fine custom engraving on the front.',
      originalPrice: 450.00,
      memberPrice: 399.00,
      currentStock: 50,
      isCustomizable: true,
      version: 1,
    },
    {
      name: 'Diamond Encrusted Bracelet',
      sku: 'BRACE-DIA-01',
      description: 'Set with brilliant-cut diamonds, this delicate bracelet adds a touch of sparkle to any wrist. Features a small charm for a personalized initial.',
      originalPrice: 1200.00,
      memberPrice: 1050.00,
      currentStock: 10,
      isCustomizable: true,
      version: 1,
    },
    {
      name: 'Custom Engraved Ring',
      sku: 'RING-CUSTOM-01',
      description: 'A minimalist band designed to be the canvas for your story. Choose between gold, silver, or rose gold finishes for your custom message.',
      originalPrice: 85.00,
      memberPrice: 75.00,
      currentStock: 200,
      isCustomizable: true,
      version: 1,
    }
  ]

  for (const product of products) {
    await prisma.product.create({
      data: product
    })
  }
  
  // Create Admin User (root/1qazXSW@)
  const rootPassword = await bcrypt.hash('1qazXSW@', 10)
  await prisma.user.create({
    data: {
      email: 'root',
      name: 'Admin Root',
      passwordHash: rootPassword,
      role: UserRole.ADMIN,
      memberTier: 'Premium'
    }
  })

  console.log('Seeding completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
