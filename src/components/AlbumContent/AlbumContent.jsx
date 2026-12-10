"use client"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, ImageIcon } from "lucide-react"

import useGalleryData from "@/hooks/useGalleryData"
import Loader from "@/components/Loader/Loader"
import AlbumList from "@/components/AlbumList/AlbumList"
import PhotoList from "@/components/PhotoList/PhotoList"

import "./AlbumContent.css"

export default function AlbumContent() {
    const GalleryData = useGalleryData()
    const { galleryPath } = useParams()

    // Поиск папки с учётом вложенности
    const Album = galleryPath.reduce((parent, name) => {
        return parent?.folders.find(folder =>
            folder.folderSlug === name ||
            encodeURIComponent(folder.folderSlug) === name
        )
    }, { folders: GalleryData ?? [] })

    // Если папка загружается - отображаем Loader
    if (!GalleryData) return <Loader />

    // Если папка не найдена
    if (Album === undefined) return (
        <div className="page-not-found">
            <span>Album not found</span>
            <Link className="button" href="/gallery">Back to gallery</Link>
        </div>
    )

    return <AlbumDetails key={Album.folderPath} album={Album} />
}

function AlbumDetails({ album }) {
    const PhotoCount = album.files.length
    const AlbumCount = album.folders.length

    // Путь к родительскому альбому
    const BackHref = album.folderHref.split("/").slice(0, -1).join("/")
    const BackLabel = BackHref === "/gallery" ? "Back to gallery" : "Back to album"

    return (
        <div className="album-content">
            <div className="album-content__heading">
                <Link className="button album-content__back" href={BackHref}>
                    <ArrowLeft size={20} aria-hidden="true" />
                    {BackLabel}
                </Link>

                <div className="album-content__info">
                    <h1>
                        <span className="h1 accent-letter">{album.folderName.charAt(0)}</span>
                        {album.folderName.slice(1)}
                    </h1>

                    {AlbumCount > 0
                        ? <AlbumBreadcrumbs album={album} />
                        : <span className="album-content__count">
                            <ImageIcon size={20} aria-hidden="true" />
                            {PhotoCount} {PhotoCount === 1 ? "photo" : "photos"}
                        </span>
                    }
                </div>
            </div>

            {/* Отображение вложенных папок */}
            {AlbumCount > 0 && (
                <AlbumList folders={album.folders} />
            )}

            {/* Отображение фотографий */}
            {PhotoCount > 0 && (
                <PhotoList photos={album.files} />
            )}

            {/* Если папка пуста */}
            {!AlbumCount && !PhotoCount && (
                <span className="album-content__empty">Album is empty</span>
            )}
        </div>
    )
}

// Путь к текущему альбому
function AlbumBreadcrumbs({ album }) {
    const Names = album.folderPath.split("/")
    const HrefSegments = album.folderHref.split("/")

    return (
        <nav className="album-content__breadcrumbs" aria-label="Breadcrumb">
            <ol>
                <li>
                    <Link href="/gallery">Gallery</Link>
                </li>

                {Names.map((name, i) => {
                    const Href = HrefSegments.slice(0, i + 3).join("/")
                    const IsCurrent = i === Names.length - 1

                    return (
                        <li key={Href}>
                            <span aria-hidden="true">/</span>

                            {IsCurrent ? (
                                <span aria-current="page">{name}</span>
                            ) : (
                                <Link href={Href}>{name}</Link>
                            )}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}
