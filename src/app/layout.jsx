import { Inter, Montserrat } from "next/font/google"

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
    return (
        <html lang="ru" className={`${inter.variable} ${montserrat.variable}`}>
            <body>
                {children}
            </body>
        </html>
    )
}