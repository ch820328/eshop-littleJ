import { describe, it, expect, vi } from 'vitest'
import { uploadAndResizeProductImage } from '@/lib/upload'

// Mock sharp
vi.mock('sharp', () => ({
  default: vi.fn(() => ({
    resize: vi.fn().mockReturnThis(),
    webp: vi.fn().mockReturnThis(),
    toFile: vi.fn().mockResolvedValue({}),
  })),
}))

// Mock fs/promises
vi.mock('fs/promises', () => {
  const mocks = {
    writeFile: vi.fn().mockResolvedValue(undefined),
    mkdir: vi.fn().mockResolvedValue(undefined),
  }
  return {
    ...mocks,
    default: mocks,
  }
})

describe('uploadAndResizeProductImage', () => {
  it('processes a file and returns the correct path structure', async () => {
    const mockFile = new File(['dummy content'], 'test.png', { type: 'image/png' })
    const result = await uploadAndResizeProductImage(mockFile)
    
    expect(result).toMatch(/^\/uploads\/[a-z0-9-]+\.webp$/)
  })

  it('handles base64 strings correctly', async () => {
    const base64Image = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
    const result = await uploadAndResizeProductImage(base64Image)
    
    expect(result).toMatch(/^\/uploads\/[a-z0-9-]+\.webp$/)
  })
})
