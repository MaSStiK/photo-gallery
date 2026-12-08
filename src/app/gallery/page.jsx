import Header from "@/components/Header/Header"
import AlbumList from "@/components/AlbumList/AlbumList"

export default function GalleryPage() {
    return (
        <>
            <Header />
            <main>
                <h1 className="visually-hidden">Photo Gallery</h1>
                <AlbumList />
            </main>
        </>
    )
}