"use client"
import Link from "next/link"
import Image from "next/image"
import Loader from "@/components/Loader/Loader"

import useGalleryData from "@/hooks/useGalleryData"

import "./Gallery.scss"

export default function Gallery({ folders }) {
    const GalleryData = useGalleryData()
    const galleryFolders = folders ?? GalleryData

    // Если папки не загрузились - отображает Loader
    if (!galleryFolders) return <Loader />

    return (
        <section className="gallery">
            {galleryFolders.map((folder) => {
                const href = `/gallery/${folder.folderPath.split("/").map(encodeURIComponent).join("/")}`

                return (
                    <Link className="folder" key={folder.folderPath} href={href}>
                        <div className="folder__image">
                            {folder.folderPreview && (
                                <Image
                                    src={folder.folderPreview}
                                    alt=""
                                    fill
                                    sizes="100vw"
                                    draggable={false}
                                />
                            )}
                        </div>

                        <div className="folder__label">
                            <h3>{folder.folderName}</h3>
                        </div>
                    </Link>
                )
            })}
        </section>
    )
}