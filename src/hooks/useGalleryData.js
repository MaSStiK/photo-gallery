import { useAtomValue } from "jotai"
import { galleryDataAtom } from "@/store/galleryDataAtom"

export default function useGalleryData() {
    return useAtomValue(galleryDataAtom)
}