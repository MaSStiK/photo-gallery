"use client"
import Link from "next/link"
import Image from "next/image"
import Loader from "@/components/Loader/Loader"

import useGalleryData from "@/hooks/useGalleryData"

import "./Gallery.scss"

export default function Gallery() {
    const GalleryData = useGalleryData()

    // Если папки не загрузились - отображает Loader
    if (!GalleryData) return <Loader />

    return (
        <section className="gallery">
            {GalleryData.map((folder) => {
                const preview = require(`../../../gallery/${folder.folderName}/${folder.folderPreview}`)
                const href = `/gallery/${folder.folderName.replaceAll(" ", "_")}`

                return (
                    <Link className="folder" key={folder.folderName} href={href}>
                        <div className="folder__image">
                            <Image
                                src={preview}
                                alt={"preview"}
                                priority
                            />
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