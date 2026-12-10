import Header from "@/components/Header/Header"
import AlbumList from "@/components/AlbumList/AlbumList"

export default function GalleryPage() {
    return (
        <>
            <Header />

            <main>
                <div className="page-heading">
                    <h1><span className="h1 accent-letter">G</span>allery</h1>
                    <p>Albums and photo collections</p>
                </div>

                <AlbumList />
            </main>
        </>
    )
}