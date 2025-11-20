import {useState} from "react";
// import axios from "axios";
import ScholarshipCard from "../components/scholarshipCard.jsx"
import "./scholarships.css"

function ScholarshipsPage() {
     // minimal state + placeholders so the component doesn't throw at runtime
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");

    const [scholarships, setScholarships] = useState([]); 
    const [loading, setLoading] = useState(false);
    const [sortOption, setSortOption] = useState("");

    // very small placeholder components (replace with real implementations later)
    const LoadingSpinner = () => null;
    const SortDropdown = ({ setSortOption: _ }) => null;

    const handleFileChange = e => {
        const f = e.target.files?.[0] || null;
        setFile(f);
        setFileName(f ? f.name : "");
    };
    
    const handleUpload = async () => {
        if (!file) return alert("Please upload a resume first."); //check to see if file has been uploaded
        const fromData = new FormData();
        fromData.appeln("resume", file);
        try {
            setLoading(true);
            // const response = await axios.post("YOUR_BACKEND_API_ENDPOINT"
            const response = await axios.post(
                //this is where you would add the api path
                fromData,
                {
                    headers: {"Content-Type": "multlipart/form-data"}
                }
            );
        }catch(e){
            alert("Error uploading resume.");
        }finally{
            setLoading(false);
        }
    }

    const sortedScholarships = [...scholarships].sort((a, b) => {
        if (sortOption === "deadline") return new Date(a.deadline) - new Date(b.deadline);
        if (sortOption === "amount") return b.amount - a.amount;
        if (sortOption === "match") return b.matchScore - a.matchScore;
        return 0;
    });
    
    return(
        <div className="container">
            {/* Upload Box */}
            {scholarships.length === 0 && (
                <div className="upload-box">
                    {/* do i need this here? */}
                    <h2 className="text-xl font-semibold mb-4">Upload Your Resume</h2> 

                    <div className="file-input-wrapper">
                        <input 
                            id="resumeUpload"
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={handleFileChange}
                            className="hidden-file-input"
                        />
                    </div>
                    



                    <button
                        onClick={handleUpload}
                        className="upload-button"
                    >
                        Upload & Find Scholarships
                    </button>

                </div>
            )}

            {/* Loader */}
            {loading && <LoadingSpinner />}

            {/* Results */}
            {scholarships.length > 0 && (
                <div className="return-box">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Your Matches</h2>

                        <SortDropdown setSortOption={setSortOption} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {sortedScholarships.map((sch) => (
                        <ScholarshipCard key={sch.id} scholarship={sch} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ScholarshipsPage