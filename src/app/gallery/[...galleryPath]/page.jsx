import { Suspense } from "react"

import Header from "@/components/Header/Header"
import AlbumContent from "@/components/AlbumContent/AlbumContent"
import Loader from "@/components/Loader/Loader"

export default function FolderPage() {
    return (
        <article>
            <Suspense fallback={null}>
                <Header />
            </Suspense>

            <Suspense fallback={<Loader />}>
                <AlbumContent />
            </Suspense>
        </article>
    )
}