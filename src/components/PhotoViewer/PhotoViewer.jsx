"use client"
import Image from "next/image"
import { TransformWrapper, TransformComponent, useControls } from "react-zoom-pan-pinch"
// https://github.com/BetterTyped/react-zoom-pan-pinch#readme

import imgPlus from "@/assets/svg/Plus.svg"
import imgMinus from "@/assets/svg/Minus.svg"
import imgFullscreen from "@/assets/svg/Fullscreen.svg"
import imgCross from "@/assets/svg/Cross.svg"

import "./PhotoViewer.css"

const PhotoViewerControls = () => {
    const { zoomIn, zoomOut, resetTransform } = useControls()

    return (
        <div className="photo-viewer__controls flex-col">
            <button title="Приблизить картинку" onClick={() => zoomIn()}>
                <Image src={imgPlus} alt="zoom-in" />
            </button>
            <button title="Отдалить картинку" onClick={() => zoomOut()}>
                <Image src={imgMinus} alt="zoom-out" />
            </button>
            <button title="Центрировать картинку" onClick={() => resetTransform()}>
                <Image src={imgFullscreen} alt="center" />
            </button>
        </div>
    )
}

export default function PhotoViewer({ src, closeFunc }) {
    return (
        <div className="photo-viewer">
            <button
                className="photo-viewer__close flex-center"
                title="Закрыть"
                onClick={closeFunc}
            >
                <Image src={imgCross} alt="close" />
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