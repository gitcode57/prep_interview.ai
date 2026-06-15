import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

 const generateInterviewReport = async ({ resume, selfDescription, jobDescription }) => {
    const formData = new FormData();
    formData.append('resume', resume);
    formData.append('selfDescription', selfDescription);
    formData.append('jobDescription', jobDescription);

    const response = await api.post('/api/interview', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    return response.data;
}

 const getInterviewReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`);
    return response.data;
}   

 const getAllInterviewReports = async () => {
    const response = await api.get(`/api/interview/reports`);
    return response.data;
}

const generateResumePdf = async (interviewReportId) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, { responseType: 'blob' });
    return response.data;
}

export { generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf };