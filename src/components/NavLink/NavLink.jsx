"use client"
import { usePathname } from "next/navigation"
import Link from "next/link"
import clsx from "clsx"

export default function NavLink({ children, href }) {
    const pathname = usePathname()

    const classes = clsx("default-transition", {
        active: pathname.startsWith(href)
    })

    return (
        <Link href={href} className={classes}>
            {children}
        </Link>
    )
}