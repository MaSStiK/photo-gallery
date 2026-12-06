"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import Image from "next/image"
import { MasonryPhotoAlbum } from "react-photo-album"

import useGalleryData from "@/hooks/useGalleryData"
import Loader from "@/components/Loader/Loader"
import PhotoViewer from "@/components/PhotoViewer/PhotoViewer"
import AlbumList from "@/components/AlbumList/AlbumList"

import "react-photo-album/masonry.css"
import "./AlbumContent.scss"

export default function AlbumContent() {
    const GalleryData = useGalleryData()
    const { galleryPath } = useParams()
    const [FullScreenSrc, setFullScreenSrc] = useState("")

    // Поиск папки с учётом вложенности
    const Folder = galleryPath.reduce((parent, name) => {
        return parent?.folders.find(folder =>
            folder.folderSlug === name ||
            encodeURIComponent(folder.folderSlug) === name
        )
    }, { folders: GalleryData ?? [] })

    function openFS(src) { // Открытие полноэкранного просмотра
        setFullScreenSrc(src)
    }

    function closeFS() { // Закрытие полноэкранного просмотра
        setFullScreenSrc("")
    }

    useEffect(() => {
        if (!FullScreenSrc) return

        const overflow = document.body.style.overflow

        document.body.style.overflow = "hidden"

        return () => {
            document.body.style.overflow = overflow
        }
    }, [FullScreenSrc])

    if (!GalleryData) return <Loader /> // Если папка загружается - отображаем Loader

    if (Folder === undefined) return ( // Если папка не найдена
        <div className="album-content__not-found">
            <p>Папка не найдена!</p>
            <Link href="/gallery" className="album-content__back-link">
                В галерею
            </Link>
        </div>
    )

    return (
        <section className="album-content">
            <h1>{Folder.folderName}</h1>

            {/* Отображение вложенных папок */}
            {Folder.folders.length > 0 && (
                <AlbumList folders={Folder.folders} />
            )}

            {/* Отображение фотографий */}
            {Folder.files.length > 0 && (
                <div className="album-content__grid">
                    <MasonryPhotoAlbum
                        photos={Folder.files}
                        spacing={10}
                        columns={width => {
                            if (width < 480) return 2
                            if (width < 768) return 3
                            if (width < 1200) return 4

                            return 5
                        }}
                        sizes={{ size: "100vw" }}
                        onClick={({ photo }) => openFS(photo.src)}
                        componentsProps={{
                            button: { className: "album-content__photo" }
                        }}
                        render={{
                            image: ({ alt = "", sizes }, { photo, width, height }) => (
                                <div
                                    className="album-content__photo-wrapper"
                                    style={{ aspectRatio: `${width} / ${height}` }}
                                >
                                    <Image
                                        src={photo.src}
                                        alt={alt}
                                        sizes={sizes}
                                        fill
                                        loading="lazy"
                                        draggable={false}
                                    />
                                </div>
                            )
                        }}
                    />
                </div>
            )}

            {/* Если папка пуста */}
            {!Folder.folders.length && !Folder.files.length && (
                <p className="album-content__empty">Папка пуста</p>
            )}

            {FullScreenSrc && <PhotoViewer src={FullScreenSrc} closeFunc={closeFS} />}
        </section>
    )
}