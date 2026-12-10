import { Inter, Montserrat } from "next/font/google"
import clsx from "clsx"

import JotaiProvider from "@/components/JotaiProvider"

import "./styles/style.css"
import "./app.css"

const inter = Inter({
    subsets: ["latin", "cyrillic"],
    variable: "--font-inter",
    display: "swap"
})

const montserrat = Montserrat({
    subsets: ["latin", "cyrillic"],
    variable: "--font-montserrat",
    display: "swap"
})

export const metadata = {
    title: "Iakov Ovchinnikov | Photographer",
    description: "Photography portfolio and gallery by Iakov Ovchinnikov"
}

export default function RootLayout({ children }) {
    const classes = clsx(inter.variable, montserrat.variable)

    return (
        <html lang="en" className={classes} data-scroll-behavior="smooth">
            <body>
                <JotaiProvider>
                    {children}
                </JotaiProvider>
            </body>
        </html>
    )
}