"use client"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import useGalleryData from "@/hooks/useGalleryData"
import Loader from "@/components/Loader/Loader"
import AlbumList from "@/components/AlbumList/AlbumList"
import PhotoList from "@/components/PhotoList/PhotoList"

import "./AlbumContent.css"

export default function AlbumContent() {
    const GalleryData = useGalleryData()
    const { galleryPath } = useParams()

    // Поиск папки с учётом вложенности
    const Folder = galleryPath.reduce((parent, name) => {
        return parent?.folders.find(folder =>
            folder.folderSlug === name ||
            encodeURIComponent(folder.folderSlug) === name
        )
    }, { folders: GalleryData ?? [] })

    // Путь к родительскому альбому
    const BackHref = ["/gallery", ...galleryPath.slice(0, -1)].join("/")

    // Если папка загружается - отображаем Loader
    if (!GalleryData) return <Loader />

    // Если папка не найдена
    if (Folder === undefined) return (
        <div className="page-not-found">
            <span>Album not found</span>
            <Link className="button" href="/gallery">Back to gallery</Link>
        </div>
    )

    return (
        <div className="album-content">
            <Link
                className="button"
                href={BackHref}
                title="Back"
                aria-label="Back to parent album"
            >
                <ArrowLeft size={24} aria-hidden="true" />
                Back
            </Link>

            <h1>{Folder.folderName}</h1>

            {/* Отображение вложенных папок */}
            {Folder.folders.length > 0 && (
                <AlbumList folders={Folder.folders} />
            )}

            {/* Отображение фотографий */}
            {Folder.files.length > 0 && (
                <PhotoList
                    key={Folder.folderPath}
                    photos={Folder.files}
                />
            )}

            {/* Если папка пуста */}
            {!Folder.folders.length && !Folder.files.length && (
                <span className="album-content__empty">Album is empty</span>
            )}
        </div>
    )
}