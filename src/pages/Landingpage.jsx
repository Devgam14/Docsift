import { Link } from "react-router-dom";
import Features from "./Features.jsx";
import HowItWorks from "./HowitWorks.jsx";
export default function Landing() {
    return (
        <div className="bg-primary text-accent font-mont">
            <section
                className="h-[40%] flex flex-col justify-center
            items-center text-center px-2 py-[8rem]"
            >
                <h1 className="text-4xl font-bold mb-4">
                    Summarize Any Document in Seconds
                </h1>
                <p className="text-lg mb-6">
                    Docsift uses AI to read, understand, and summarize PDFs in
                    your language — no signup needed to start .
                </p>
                <Link
                    to="/summarise"
                    className="bg-sec text-primary px-6 py-3 rounded-xl shadow
                border-none no-underline"
                >
                    Try It Now
                </Link>
            </section>

            <section className="px-6 py-6 text-center">
                <h2 className="text-2xl font-semibold mb-2 text-sec">
                    The Problem
                </h2>
                <p className="text-accent mb-[3rem] text-center">
                    Long documents slow you down. Research, legal docs, reports
                    — reading everything takes hours.
                </p>
            </section>
            <section className="px-6 py-12 bg-primary text-sec h-[16rem]
            text-center ">
                <h2 className="text-2xl font-semibold mb-2 ">The Solution</h2>
                <p className="font-bold">
                    Upload a file → get a clean, accurate summary in seconds.
                    Works on mobile. Works in multiple languages.
                </p>
            </section>
            <HowItWorks />
            <Features />

            <section className="px-6 py-12 text-center">
                <Link
                    to="/summarise"
                    className="bg-sec text-primary px-6 py-3 rounded-xl
                shadow border-none no-underline"
                >
                    Start Summarizing Now
                </Link>
            </section>

            <footer className="px-6 py-4 text-sm text-gray-500 text-center">
                Docsift © 2025 | Privacy | Contact
            </footer>
        </div>
    );
}
