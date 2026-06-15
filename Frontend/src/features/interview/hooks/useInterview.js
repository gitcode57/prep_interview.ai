import {generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf} from "../services/interview.api"
import { useContext, useCallback } from "react"
import { InterviewContext } from "../interview.context"


export const useInterview = () => {
    const context = useContext(InterviewContext);
    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }
    const { loading, setLoading, report, setReport, reports, setReports } = context;

    const generateReport = async (jobDescription, selfDescription, resume) => {
       setLoading(true);
         try {  
            const response = await generateInterviewReport({ jobDescription, selfDescription, resume });
            const reportData = response.interviewReport;
            setReport(reportData);
            // Cache to localStorage
            localStorage.setItem(`interview_report_${reportData._id}`, JSON.stringify(reportData));
            return reportData;
        }catch (error) {
            console.log("Error generating interview report:", error);
            throw error;
        }finally {
            setLoading(false);
        }
    }

    const getReportById = useCallback(async (interviewId) => {
        setLoading(true);
        try {
            // First check localStorage for cached data
            const cachedData = localStorage.getItem(`interview_report_${interviewId}`);
            if (cachedData) {
                setReport(JSON.parse(cachedData));
            }

            // Fetch from API
            const response = await getInterviewReportById(interviewId);
            const reportData = response.interviewReport;
            setReport(reportData);
            // Update cache
            localStorage.setItem(`interview_report_${interviewId}`, JSON.stringify(reportData));
            return reportData;
        } catch (error) {
            console.log("Error fetching interview report by ID:", error);
            
            // Try to use cached data if API fails
            const cachedData = localStorage.getItem(`interview_report_${interviewId}`);
            if (cachedData) {
                setReport(JSON.parse(cachedData));
                return JSON.parse(cachedData);
            }
            throw error;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setReport])

    const getAllReports = async () => {
        setLoading(true);
        try {
            const response = await getAllInterviewReports();
            setReports(response.interviewReports);
        } catch (error) {
            console.log(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }

    const getResumePdf = async (interviewReportId) => {
      setLoading(true)
      let response = null
      try {
        response = await generateResumePdf(interviewReportId);
        const url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `resume_${interviewReportId}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      } catch (error) {
        console.log(error);
        throw error;
      } finally {
        setLoading(false);
      }
    };

    return {
        loading, report, reports, generateReport, getReportById, getAllReports, getResumePdf
    }
}