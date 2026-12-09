import { Suspense } from "react"
import Link from "next/link"
import NavLink from "@/components/NavLink/NavLink"

import "./Header.css"

export default function Header() {
    return (
        <header>
            <Link href="/" className="flex-col gap-1">
                <span className="h1">Iakov Ovchinnikov</span>
                <div className="flex-row flex-center gap-3 header-subtitle">
                    <hr />
                    <span className="h2">Photographer</span>
                    <hr />
                </div>
            </Link>

            <nav>
                <Suspense fallback={null}>
                    <ul className="flex-row">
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
                </Suspense>
            </nav>
        </header>
    )
}