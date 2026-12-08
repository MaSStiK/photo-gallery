import { Inter, Montserrat } from "next/font/google"
import clsx from "clsx"

import "./app.css"
import "./app-phone.css"
import "./styles/style.css"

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
    title: "Яков Овчинников",
    description: "Галерея фото Якова Овчинникова",
}

export default function RootLayout({ children }) {
    const classes = clsx(inter.variable, montserrat.variable)

    return (
        <html lang="ru" className={classes} data-scroll-behavior="smooth">
            <body>
                {children}
            </body>
        </html>
    )
}