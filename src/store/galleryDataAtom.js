import { atom } from "jotai"
import { unwrap } from "jotai/utils"

const asyncGalleryDataAtom = atom(async () => {
    if (typeof window === "undefined") return null

    const res = await fetch("/api/gallery")

    if (!res.ok) {
        throw new Error("Failed to fetch gallery")
    }

    const data = await res.json()

    return data.gallery.sort((a, b) => b.birthtimeMs - a.birthtimeMs)
})

/**
 * null - галерея загружается
 * [] - галерея загружена, но пуста
 * [...] - галерея загружена и содержит данные
 *
 * При ошибке загрузки выбрасывается исключение
 */
export const galleryDataAtom = unwrap(asyncGalleryDataAtom, () => null)