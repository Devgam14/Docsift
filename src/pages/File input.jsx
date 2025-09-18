import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudUploadAlt } from "@fortawesome/free-solid-svg-icons";

const FileInput = ({ onFileChange }) => {
    const [fileNames, setFileNames] = useState("No file chosen");

    const handleFileChange = event => {
        const files = event.target.files;
        if (files.length > 0) {
            const names = Array.from(files)
                .map(file => file.name)
                .join(", ");
            setFileNames(names);
        }
         if (onFileChange) {
                onFileChange(files);   // <-- pass files instead of null
            }
         else{
            setFileNames("No file chosen");
            // Notify parent that no file exists
            if (onFileChange) {
                onFileChange(null);
            }
    }
}

    return (
        <div className="flex items-center justify-center h-[10%] bg-primary">
            <div className="relative">
                <input
                    type="file"
                    id="fileInput"
                    className="hidden"
                    multiple
                    onChange={handleFileChange}
                />
                <label
                    htmlFor="fileInput"
                    className="flex items-center gap-3 px-6 py-3 text-primary bg-sec rounded-xl cursor-pointer text-lg font-semibold shadow-md hover:from-blue-600 hover:to-teal-600 hover:shadow-lg hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                    <FontAwesomeIcon
                        icon={faCloudUploadAlt}
                        className="text-xl text-primary"
                    />
                    Choose Files
                </label>
                <div className="mt-3 text-sm text-accent text-center max-w-xs break-words">
                    {fileNames}
                </div>
            </div>
        </div>
    );
};

export default FileInput;
