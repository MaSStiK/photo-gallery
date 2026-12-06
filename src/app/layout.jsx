import { Inter, Playfair_Display } from "next/font/google"

import "./app.css"
import "./app-phone.css"
import "./styles/style.css"

const inter = Inter({
    subsets: ["latin", "cyrillic"],
    variable: "--font-inter",
    display: "swap"
})

const playfairDisplay = Playfair_Display({
    subsets: ["latin", "cyrillic"],
    variable: "--font-playfair-display",
    display: "swap"
})

export const metadata = {
    title: "Яков Овчинников",
    description: "Галерея фото Якова Овчинникова",
}

export default function RootLayout({ children }) {
    return (
        <html lang="ru" className={`${inter.variable} ${playfairDisplay.variable}`}>
            <body>
                {children}
            </body>
        </html>
    )
}