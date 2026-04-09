import { vi, describe, it, expect } from 'vitest'

// Mock dependencies
vi.mock('server-only', () => ({}))
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))
vi.mock('@/auth', () => ({
  auth: vi.fn(),
}))

import { updateUserRole, deleteUser } from '../../app/actions/user'
import { db } from '../../lib/db'
import { auth } from '../../auth'

describe('User Management Action Logic', () => {
  it('prevents non-admins from updating roles', async () => {
    ;(auth as any).mockResolvedValue({ user: { role: 'USER' } })

    await expect(updateUserRole('user-1', 'ADMIN')).rejects.toThrow('Unauthorized')
  })

  it('allows admins to update roles', async () => {
    ;(auth as any).mockResolvedValue({ user: { role: 'ADMIN' } })
    
    await updateUserRole('user-1', 'ADMIN')

    expect(db.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: { role: 'ADMIN' }
    })
  })

  it('prevents self-deletion', async () => {
    ;(auth as any).mockResolvedValue({ user: { id: 'admin-1', role: 'ADMIN' } })

    await expect(deleteUser('admin-1')).rejects.toThrow('Cannot delete own account')
  })

  it('allows admins to delete other users', async () => {
    ;(auth as any).mockResolvedValue({ user: { id: 'admin-1', role: 'ADMIN' } })

    await deleteUser('user-2')

    expect(db.user.delete).toHaveBeenCalledWith({
      where: { id: 'user-2' }
    })
  })
})
