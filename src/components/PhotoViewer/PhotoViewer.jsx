"use client"
import Image from "next/image"
import { TransformWrapper, TransformComponent, useControls } from "react-zoom-pan-pinch"
// https://github.com/BetterTyped/react-zoom-pan-pinch#readme

import { Plus, Minus, Maximize, X } from "lucide-react"

import "./PhotoViewer.css"

const PhotoViewerControls = () => {
    const { zoomIn, zoomOut, resetTransform } = useControls()

    return (
        <div className="flex-col gap-2 photo-viewer__controls">
            <button className="button" title="Zoom in" onClick={() => zoomIn()}>
                <Plus size={24} />
            </button>
            <button className="button" title="Zoom out" onClick={() => zoomOut()}>
                <Minus size={24} />
            </button>
            <button className="button" title="Reset zoom" onClick={() => resetTransform()}>
                <Maximize size={24} />
            </button>
        </div>
    )
}

export default function PhotoViewer({ src, closeFunc }) {
    return (
        <div className="photo-viewer">
            <button
                className="button photo-viewer__close"
                title="Close"
                onClick={closeFunc}
            >
                <X size={24} />
            </button>

            <TransformWrapper initialScale={1}>
                <PhotoViewerControls />

                <TransformComponent>
                    <div className="photo-viewer__image-wrapper">
                        <div className="photo-viewer__image">
                            <Image
                                src={src}
                                alt="full-screen"
                                fill
                                unoptimized
                                draggable={false}
                            />
                        </div>
                    </div>
                </TransformComponent>
            </TransformWrapper>
        </div>
    )
}