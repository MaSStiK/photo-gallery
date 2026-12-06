"use client"
import Link from "next/link"
import Image from "next/image"
import Loader from "@/components/Loader/Loader"

import useGalleryData from "@/hooks/useGalleryData"

import "./AlbumList.scss"

export default function AlbumList({ folders }) {
    const GalleryData = useGalleryData()
    const galleryFolders = folders ?? GalleryData

    // Если папки не загрузились - отображает Loader
    if (!galleryFolders) return <Loader />

    return (
        <section className="album-list">
            {galleryFolders.map((folder) => {
                return (
                    <Link
                        className="folder"
                        key={folder.folderPath}
                        href={folder.folderHref}
                    >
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