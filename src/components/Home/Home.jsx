"use client";
import Link from "next/link"

import "./Home.css"

export default function Home() {
    return (
        <div className="home">
            <div className="home__content">
                <h1 className="font-heading">Iakov Ovchinnikov</h1>
                <h2>Photographer</h2>
                <nav>
                    <ul>
                        <li><Link href="/portfolio">Portfolio</Link></li>
                        <li><Link href="/gallery">Gallery</Link></li>
                        <li><Link href="/contacts">Contacts</Link></li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}