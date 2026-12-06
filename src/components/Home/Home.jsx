"use client";
import Link from "next/link"

import "./Home.css"

export default function Home() {
    return (
        <div className="home">
            <div className="home__content">
                <h1>Iakov Ovchinnikov</h1>
                <h2>Photographer</h2>
                <nav>
                    <ul>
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