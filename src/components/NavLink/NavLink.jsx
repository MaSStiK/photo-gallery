"use client"
import { usePathname } from "next/navigation"
import Link from "next/link"
import clsx from "clsx"

export default function NavLink({ children, href }) {
    const pathname = usePathname()

    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    const classes = clsx({
        active: isActive
    })

    return (
        <Link
            href={href}
            className={classes}
            aria-current={pathname === href ? "page" : undefined}
        >
            {children}
        </Link>
    )
}