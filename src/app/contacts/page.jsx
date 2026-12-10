import Header from "@/components/Header/Header"
import Contacts from "@/components/Contacts/Contacts"

export default function ContactsPage() {
    return (
        <>
            <Header />

            <main>
                <div className="page-heading">
                    <h1><span className="accent-letter">C</span>ontacts</h1>
                    <p>Get in touch for inquiries and collaborations</p>
                </div>

                <Contacts />
            </main>
        </>
    )
}