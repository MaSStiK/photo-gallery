"use client"
import Link from "next/link"
import Image from "next/image"
import clsx from "clsx"
import { ImageIcon, ArrowRight, FolderOpen } from "lucide-react"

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
    const PhotoCount = countPhotos(album)
    const Classes = clsx("album", {
        "album--empty": !album.folderPreview
    })

    return (
        <li>
            <Link className={Classes} href={album.folderHref}>
                <div className="album__image">
                    {album.folderPreview
                        ? <Image
                            src={album.folderPreview}
                            alt=""
                            fill
                            sizes="(max-width: 1280px) calc(100vw - 40px), 1240px"
                            loading={loadingType}
                            draggable={false}
                        />
                        : <FolderOpen size={64} strokeWidth={1.5} aria-hidden="true" />
                    }
                </div>

                <div className="album__content">
                    <div className="album__info">
                        <span className="h2">{album.folderName}</span>

                        <span className="text-with-icon">
                            <ImageIcon size={20} aria-hidden="true" />
                            {PhotoCount} {PhotoCount === 1 ? "photo" : "photos"}
                        </span>
                    </div>

                    <span className="album__arrow default-transition">
                        <ArrowRight size={24} aria-hidden="true" />
                    </span>
                </div>
            </Link>
        </li>
    )
}

// Подсчёт фотографий с учётом вложенных альбомов
function countPhotos(album) {
    let count = album.files.length

    for (const folder of album.folders) {
        count += countPhotos(folder)
    }

    return count
}
