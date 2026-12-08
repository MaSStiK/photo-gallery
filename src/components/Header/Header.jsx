"use client";
import Link from "next/link"
import NavLink from "@/components/NavLink/NavLink"

import "./Header.css"

export default function Header() {
    return (
        <header>
            <Link href="/" className="flex-col">
                <span className="h1">Iakov Ovchinnikov</span>
                <span className="h2">Photographer</span>
            </Link>

            <nav>
                <ul className="flex-row gap-5">
                    <li>
                        <NavLink href="/portfolio">Portfolio</NavLink>
                    </li>
                    <li>
                        <NavLink href="/gallery">Gallery</NavLink>
                    </li>
                    <li>
                        <NavLink href="/contacts">Contacts</NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
}