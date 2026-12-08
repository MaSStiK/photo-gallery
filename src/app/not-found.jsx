import Header from "@/components/Header/Header"

import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <Header />
            <main>
                <div className="page-not-found">
                    <span>Page not found</span>
                    <Link className="button" href="/">Back to home</Link>
                </div>
            </main>
        </>
    )
}