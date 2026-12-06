"use client"
import Image from "next/image"
import { TransformWrapper, TransformComponent, useControls } from "react-zoom-pan-pinch"
// https://github.com/BetterTyped/react-zoom-pan-pinch#readme

import imgPlus from "@/assets/svg/Plus.svg"
import imgMinus from "@/assets/svg/Minus.svg"
import imgFullscreen from "@/assets/svg/Fullscreen.svg"
import imgCross from "@/assets/svg/Cross.svg"

import "./PhotoViewer.scss"

const PhotoViewerControls = () => {
    const { zoomIn, zoomOut, resetTransform } = useControls()

    return (
        <div className="fullscreen__controls flex-col">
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
        <div className="fullscreen">
            <button
                className="fullscreen__close tp"
                title="Закрыть"
                onClick={closeFunc}
            >
                <Image src={imgCross} alt="close" />
            </button>

            <TransformWrapper initialScale={1}>
                <PhotoViewerControls />

                <TransformComponent>
                    <div className="fullscreen__image-wrapper">
                        <div className="fullscreen__image">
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