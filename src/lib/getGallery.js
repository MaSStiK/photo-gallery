import { readdir, stat } from "node:fs/promises"
import path from "node:path"

import getPhoto from "@/lib/getPhoto"

const GALLERY_ROOT = path.join(process.cwd(), "public", "gallery")

const IMAGE_EXTENSIONS = new Set([
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif"
])

// Формирование названия папки для URL
function getFolderSlug(name) {
    return name.trim().toLowerCase().replace(/\s+/g, "-")
}

async function readGalleryFolder(segments = []) {
    const folderPath = path.join(GALLERY_ROOT, ...segments)
    const entries = await readdir(folderPath, { withFileTypes: true })
    const info = await stat(folderPath)

    const folders = []
    const files = []

    entries.sort((a, b) => a.name.localeCompare(b.name, undefined, {
        numeric: true
    }))

    for (const entry of entries) {
        const entrySegments = [...segments, entry.name]

        // Рекурсивное чтение вложенных папок
        if (entry.isDirectory()) {
            folders.push(await readGalleryFolder(entrySegments))
            continue
        }

        // Пропускаем всё, кроме изображений
        if (!entry.isFile()) continue
        if (!IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue

        // Получение данных фотографии
        try {
            files.push(await getPhoto(entrySegments))
        } catch (error) {
            console.error(`Unable to read image: ${entry.name}`, error)
        }
    }

    // Сортировка альбомов по названию
    folders.sort((a, b) => a.folderName.localeCompare(b.folderName, undefined, {
        numeric: true,
        sensitivity: "base"
    }))

    // Выбрать первый preview или null
    // Используем оригинал фотографии или обложку вложенной папки
    const folderPreview = files[0]?.src
        ?? folders.find(folder => folder.folderPreview)?.folderPreview
        ?? null

    const folderName = segments.at(-1) ?? "gallery"
    const folderSlug = getFolderSlug(folderName)
    const folderHref = ["/gallery", ...segments.map(getFolderSlug).map(encodeURIComponent)].join("/")

    return {
        folderName,
        folderPath: segments.join("/"),
        folderSlug,
        folderHref,
        folderPreview,
        birthtimeMs: info.birthtimeMs,
        folders,
        files
    }
}

export default async function getGallery() {
    const root = await readGalleryFolder()

    return root.folders
}