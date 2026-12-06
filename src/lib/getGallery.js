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

    // Сортировка папок от новых к старым
    folders.sort((a, b) => b.birthtimeMs - a.birthtimeMs)

    // Выбрать первый preview или null
    // Используем оригинал фотографии или обложку вложенной папки
    const folderPreview = files[0]?.src
        ?? folders.find(folder => folder.folderPreview)?.folderPreview
        ?? null

    return {
        folderName: segments.at(-1) ?? "gallery",
        folderPath: segments.join("/"),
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