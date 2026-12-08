"use client"
import Link from "next/link"
import Image from "next/image"
import Loader from "@/components/Loader/Loader"

import useGalleryData from "@/hooks/useGalleryData"

import "./AlbumList.css"

export default function AlbumList({ folders }) {
    const GalleryData = useGalleryData()
    const galleryAlbums = folders ?? GalleryData

    // Если альбомы не загрузились - отображаем Loader
    if (!galleryAlbums) return <Loader />

    return (
        <ul className="album-list">
            {galleryAlbums.map((album, i) => (
                <AlbumItem
                    key={album.folderPath}
                    album={album}
                    loadingType={i < 3 ? "eager" : "lazy"}
                />
            ))}
        </ul>
    )
}

function AlbumItem({ album, loadingType }) {
    return (
        <li>
            <Link className="album" href={album.folderHref}>
                <div className="album__image">
                    {album.folderPreview && (
                        <Image
                            src={album.folderPreview}
                            alt=""
                            fill
                            sizes="100vw"
                            loading={loadingType}
                            draggable={false}
                        />
                    )}
                </div>

                <div className="album__label">
                    <span className="h3">{album.folderName}</span>
                </div>
            </Link>
        </li>
    )
}