import Header from "@/components/Header/Header"
import AlbumList from "@/components/Portfolio/Portfolio"

export default function GalleryPage() {
    return (
        <>
            <Header />
            <main>
                <h1 className="visually-hidden">Photography Portfolio</h1>
                <AlbumList />
            </main>
        </>
    )
}