import { useState } from "react";
import { InterviewContext } from "./interviewContext.js";

export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [pdfLoading, setPdfLoading] = useState(false);
    const [error, setError] = useState(null);
    const [report, setReport] = useState(null);
    const [reports, setReports] = useState([]);

    return (
        <InterviewContext.Provider
            value={{
                loading,
                setLoading,
                pdfLoading,
                setPdfLoading,
                error,
                setError,
                report,
                setReport,
                reports,
                setReports
            }}
        >
            {children}
        </InterviewContext.Provider>
    );
};
