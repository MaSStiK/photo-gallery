"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import Image from "next/image"
import { MasonryPhotoAlbum } from "react-photo-album"

import useGalleryData from "@/hooks/useGalleryData"
import Loader from "@/components/Loader/Loader"
import Fullscreen from "@/components/Fullscreen/Fullscreen"

import "react-photo-album/masonry.css"
import "./Files.scss"

export default function Files() {
    const GalleryData = useGalleryData()
    const { galleryName } = useParams()
    const [FullScreenSrc, setFullScreenSrc] = useState("")

    const Folder = GalleryData?.find(folder => {
        const name = folder.folderName.replaceAll(" ", "_")

        return name === galleryName || encodeURIComponent(name) === galleryName
    })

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
        <div className="folder-not-found">
            <p>Папка не найдена!</p>
            <Link href="/gallery" className="folder-not-found__link">
                В галерею
            </Link>
        </div>
    )

    const photos = Folder.files.map(file => {
        const image = require(`../../../gallery/${Folder.folderName}/${file}`)
        const src = image.default ?? image

        return {
            src: src.src,
            width: src.width,
            height: src.height,
            alt: file,
            key: file,
            original: src
        }
    })

    return (
        <section className="files">
            <h1>{Folder.folderName}</h1>

            <div className="grid">
                <MasonryPhotoAlbum
                    photos={photos}
                    spacing={10}
                    columns={width => {
                        if (width < 480) return 2
                        if (width < 768) return 3
                        if (width < 1200) return 4

                        return 5
                    }}
                    sizes={{ size: "100vw" }}
                    onClick={({ photo }) => openFS(photo.original)}
                    componentsProps={{
                        button: { className: "file__image" }
                    }}
                    render={{
                        image: ({ alt, sizes }, { photo, width, height }) => (
                            <div style={{
                                position: "relative",
                                width: "100%",
                                aspectRatio: `${width} / ${height}`
                            }}>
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

            {FullScreenSrc && <Fullscreen src={FullScreenSrc} closeFunc={closeFS} />}
        </section>
    )
}