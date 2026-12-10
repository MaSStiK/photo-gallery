import Header from "@/components/Header/Header"
import Portfolio from "@/components/Portfolio/Portfolio"

export default function PortfolioPage() {
    return (
        <>
            <Header />

            <main>
                <div className="page-heading">
                    <h1><span className="h1 accent-letter">P</span>ortfolio</h1>
                    <p>A selection of my best photographs</p>
                </div>

                <Portfolio />
            </main>
        </>
    )
}