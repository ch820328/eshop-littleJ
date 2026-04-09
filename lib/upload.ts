import sharp from "sharp"
import { join } from "path"
import { writeFile, mkdir } from "fs/promises"
import { v4 as uuidv4 } from "uuid"

const UPLOAD_DIR = join(process.cwd(), "public/uploads")

/**
 * Handles image upload and resizing to 800x800 for consistent product photos.
 * @param file The uploaded file (File or Buffer)
 * @returns The relative path to the uploaded image
 */
export async function uploadAndResizeProductImage(file: File | Buffer | string) {
  try {
    // Ensure upload directory exists
    await mkdir(UPLOAD_DIR, { recursive: true })

    const buffer = file instanceof File ? Buffer.from(await file.arrayBuffer()) : (typeof file === 'string' ? Buffer.from(file, 'base64') : file)
    const filename = `${uuidv4()}.webp`
    const path = join(UPLOAD_DIR, filename)

    await sharp(buffer)
      .resize(800, 800, {
        fit: "cover",
        position: "center",
      })
      .webp({ quality: 85 })
      .toFile(path)

    return `/uploads/${filename}`
  } catch (error) {
    console.error("Image processing failed:", error)
    throw new Error("Failed to process image")
  }
}
