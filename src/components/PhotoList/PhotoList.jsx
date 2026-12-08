"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import { MasonryPhotoAlbum } from "react-photo-album"

import PhotoViewer from "@/components/PhotoViewer/PhotoViewer"

import "react-photo-album/masonry.css"
import "./PhotoList.css"

export default function PhotoList({ photos }) {
    const [FullScreenSrc, setFullScreenSrc] = useState("")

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

    return (
        <div className="photo-list">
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
                onClick={({ photo }) => openFS(photo.src)}
                componentsProps={{
                    button: { className: "photo-list__photo" }
                }}
                render={{
                    image: ({ alt = "", sizes }, { photo, width, height }) => (
                        <div
                            className="photo-list__photo-wrapper"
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

            {FullScreenSrc && <PhotoViewer src={FullScreenSrc} closeFunc={closeFS} />}
        </div>
    )
}