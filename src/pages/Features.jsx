        import { FaFilePdf, FaGlobeAfrica, FaLock } from 'react-icons/fa';
const Features = () => {
    return (
// ... other imports

<section className="px-6 py-12">
    <div className="container mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Features</h2>
        <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
                <FaFilePdf size={24} className="text-sec" />
                <p>Summarize long PDFs</p>
            </div>
            <div className="flex items-center space-x-2">
                <FaGlobeAfrica size={24} className="text-sec" />
                <p>Multiple languages including a wide range of African languages</p>
            </div>
            <div className="flex items-center space-x-2">
                <FaLock size={24} className="text-sec" />
                <p>Private — your data is safe</p>
            </div>
        </div>
    </div>
</section>
// ... rest of the decodeURIComponent
    );
};
export default Features;
