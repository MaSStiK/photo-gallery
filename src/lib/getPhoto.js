import path from "node:path"
import sharp from "sharp"

const GALLERY_ROOT = path.join(process.cwd(), "public", "gallery")
const GALLERY_URL = "/gallery"

export default async function getPhoto(segments) {
    const filePath = path.join(GALLERY_ROOT, ...segments)
    const metadata = await sharp(filePath).metadata()

    const { width, height } = metadata.autoOrient ?? metadata

    if (!width || !height) {
        throw new Error(`Invalid image dimensions: ${filePath}`)
    }

    const src = `${GALLERY_URL}/${segments.map(encodeURIComponent).join("/")}`

    return {
        src,
        width,
        height,
        alt: segments.at(-1)
    }
}