"use client";
import Link from "next/link"

import "./Home.css"

export default function Home() {
    return (
        <div className="home">
            <div className="home__content">
                <h1 className="text-white">Iakov Ovchinnikov</h1>
                <h2 className="text-white">Photographer</h2>
                <nav>
                    <ul className="flex-col gap-5">
                        <li>
                            <Link className="default-transition" href="/portfolio">Portfolio</Link>
                        </li>
                        <li>
                            <Link className="default-transition" href="/gallery">Gallery</Link>
                        </li>
                        <li>
                            <Link className="default-transition" href="/contacts">Contacts</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}