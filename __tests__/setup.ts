import '@testing-library/jest-dom'
import { vi, beforeEach } from 'vitest'

// Mock Prisma
const mockDb = {
  product: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    updateMany: vi.fn(),
    delete: vi.fn(),
    count: vi.fn(),
  },
  order: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    count: vi.fn(),
  },
  user: {
    findUnique: vi.fn(),
    findMany: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    count: vi.fn(),
  },
  $transaction: vi.fn(async function(this: any, callback) {
    return await callback(this);
  }), 
}

vi.mock('/home/project/Little.J/lib/db', () => ({ db: mockDb }))
vi.mock('/home/project/Little.J/lib/db.ts', () => ({ db: mockDb }))
vi.mock('../../lib/db', () => ({ db: mockDb }))

// Mock Redis
vi.mock('@/lib/redis', () => ({
  redis: {
    get: vi.fn(),
    set: vi.fn(),
    del: vi.fn(),
  },
}))

// Mock NextAuth
vi.mock('next-auth', () => ({
  default: vi.fn(),
  auth: vi.fn(),
}))

// Mock next/cache
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))

// Mock server-only
vi.mock('server-only', () => ({}))

// Clean up mocks before each test
beforeEach(() => {
  vi.resetAllMocks()
  localStorage.clear()
})
