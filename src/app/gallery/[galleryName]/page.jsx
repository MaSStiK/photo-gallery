import { Suspense } from "react"

import Header from "@/components/Header/Header"
import Files from "@/components/Files/Files"
import Loader from "@/components/Loader/Loader"

export default function FolderPage() {
    return (
        <article>
            <Suspense fallback={null}>
                <Header />
            </Suspense>

            <Suspense fallback={<Loader />}>
                <Files />
            </Suspense>
        </article>
    )
}