import { useCallback, useContext, useEffect } from "react";
import { useParams } from "react-router";
import {
    getAllInterviewReports,
    generateInterviewReport,
    getInterviewReportById,
    generateResumePdf
} from "../services/interview.api";
import { InterviewContext } from "../interviewContext.js";

export const useInterview = () => {
    const context = useContext(InterviewContext);
    const { interviewId } = useParams();

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {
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
    } = context;

    const generateReport = useCallback(async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true);
        setError(null);
        try {
            const response = await generateInterviewReport({
                jobDescription,
                selfDescription,
                resumeFile
            });
            setReport(response.interviewReport);
            return response.interviewReport;
        } catch (err) {
            const message = err?.response?.data?.message || err?.message || "Failed to generate interview report.";
            setError(message);
            return null;
        } finally {
            setLoading(false);
        }
    }, [setError, setLoading, setReport]);

    const getReportById = useCallback(async (id) => {
        setLoading(true);
        setError(null);
        try {
            const response = await getInterviewReportById(id);
            setReport(response.interviewReport);
            return response.interviewReport;
        } catch (err) {
            const message = err?.response?.data?.message || err?.message || "Failed to load interview report.";
            setError(message);
            setReport(null);
            return null;
        } finally {
            setLoading(false);
        }
    }, [setError, setLoading, setReport]);

    const getReports = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getAllInterviewReports();
            setReports(response.interviewReports || []);
            return response.interviewReports || [];
        } catch (err) {
            const message = err?.response?.data?.message || err?.message || "Failed to load recent reports.";
            setError(message);
            return [];
        } finally {
            setLoading(false);
        }
    }, [setError, setLoading, setReports]);

    const getResumePdf = useCallback(async (interviewReportId) => {
        setPdfLoading(true);
        setError(null);
        let url = null;
        try {
            const response = await generateResumePdf({ interviewReportId });
            url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `resume_${interviewReportId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (err) {
            const message = err?.response?.data?.message || err?.message || "Failed to generate resume PDF.";
            setError(message);
        } finally {
            if (url) {
                window.URL.revokeObjectURL(url);
            }
            setPdfLoading(false);
        }
    }, [setError, setPdfLoading]);

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        } else {
            getReports();
        }
    }, [interviewId, getReportById, getReports]);

    return {
        loading,
        pdfLoading,
        error,
        setError,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        getResumePdf
    };
};
