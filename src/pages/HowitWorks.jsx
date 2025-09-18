import React from "react";
import { FaFilePdf, FaMagic, FaClipboardCheck } from "react-icons/fa"; // Icons to make it visually appealing

const HowItWorks = () => {
    return (
        <section className="how-it-works py-16 bg-primary text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold mb-8 text-accent">How Docsift Works</h2>
                <p className="text-lg text-accent mb-12 max-w-2xl mx-auto">
                    It's as simple as 1, 2, 3. Get accurate summaries in
                    seconds.
                </p>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Step 1 */}
                    <div className="flex flex-col items-center">
                        <div className="p-4 rounded-full bg-sec
                        text-primary mb-4">
                            <FaFilePdf size={48} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                            1. Upload Your Document
                        </h3>
                        <p className="text-accent">
                            Select the PDF or document you want to summarize.
                            Our system supports various file types.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center">
                        <div className="p-4 rounded-full bg-sec text-primary mb-4">
                            <FaMagic size={48} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                            2. Let Our AI Do the Magic
                        </h3>
                        <p className="text-accent">
                            Our advanced AI model instantly reads and
                            understands the key concepts in your document.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center">
                        <div className="p-4 rounded-full bg-sec
                        text-primary mb-4">
                            <FaClipboardCheck size={48} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                            3. Get Your Summary Instantly
                        </h3>
                        <p className="text-accent">
                            Receive a concise, accurate summary of your document
                            in your preferred language.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
