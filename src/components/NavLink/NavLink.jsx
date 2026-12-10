"use client"
import { usePathname } from "next/navigation"
import Link from "next/link"
import clsx from "clsx"

import "./NavLink.css"

export default function NavLink({ children, href }) {
    const pathname = usePathname()

    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    const classes = clsx("nav-link", {
        active: isActive
    })

    return (
        <Link href={href} className={classes}>
            {children}
        </Link>
    )
}