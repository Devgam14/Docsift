import { Link } from "react-router-dom";
import { useState } from "react";
import FileInput from "./File input.jsx";
const SummaryPage = () => {
    const [fileSelected, setfileSelected] = useState(false);
    const showPrivacyNote = (file) => {
      if(file) {
        setfileSelected(true)
      }else{
        setfileSelected(false)
      }
    }
    const token = localStorage.getItem("token")
    alert(token)
    return (
        <div className="pt-[20%] bg-primary ">
            <main className="w-[80%] ml-[10%] h-[40%] pt-[20%] border-2  border-sec flex items-center flex-col bg-primary gap-1">
                <FileInput onFileChange={showPrivacyNote} />
                {fileSelected && (
                    <section className="text-red-300 font-mont text-left text-[1rem] mt-2">
                        <h3 className="font-medium mb-1">Privacy Note</h3>
                        <p>
                            Docsift processes your PDF securely and extracts
                            only the text you ask for. We do not permanently
                            store your file or its contents. After extraction,
                            the original file is deleted from our servers
                            immediately. We also do not keep a history of your
                            documents — only the text you choose to work with
                            stays active in your session.
                        </p>
                    </section>
                )}
                <Link to="/" className="no-underline text-accent my-[3rem]">
                    Home
                </Link>
                <Link
                    to="/register"
                    className="text-sec font-medium
                no-underline"
                >
                    Start Sifting Docs
                </Link>
            </main>
        </div>
    );
};
export default SummaryPage;
