const _pdfParse = require('pdf-parse');
const pdfParse = _pdfParse.default || _pdfParse;  // ✅ handles both export styles

const {generateInterviewReport, generateResumePdf} = require('../services/ai.service');
const interviewReportModel = require('../models/interviewReport.model');

const generateInterviewReportController = async (req, res) => {
  try {
    // ✅ Now works correctly
    const pdfData = await pdfParse(req.file.buffer);
    const resumeContent = pdfData.text;

    const { selfDescription, jobDescription } = req.body;

    const interviewReportByAi = await generateInterviewReport({
      resume: resumeContent,
      selfDescription,
      jobDescription,
    });

    
    const interviewReport = await interviewReportModel.create({
      user: req.user.id,
      resumeText: resumeContent,
      selfDescription,
      jobDescription,
      ...interviewReportByAi
    });

    res.status(200).json({
      message: "Interview report generated successfully",
      interviewReport,
    });

  } catch (error) {
    console.error("Controller error:", error);
    res.status(500).json({
      message: error.message || "Something went wrong",
    });
  }
};

/**
 * @route POST /api/interview
 * @desc Generate an interview report
 * @access private
 */ 
const  getInterviewReportsByIdController = async (req, res) => {
     const { interviewId } = req.params;

     const interviewReport = await interviewReportModel.findOne({_id: interviewId , user: req.user.id});
      if(!interviewReport) {
        return res.status(404).json({
          message: "Interview report not found"
        })
      }

      return res.status(200).json({
        message: "Interview report found successfully",
        interviewReport
      })
}

/**
 * @route POST /api/interview
 * @desc Generate all interview report
 * @access private
 */ 
const getAllInterviewReportsController = async (req, res) => {
  const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -_v -technicalQuestions -behavioralQuestions -skillGaps ");

  return res.status(200).json({
    message: "All interview reports found successfully",
    interviewReports
  })
}


/**
 * @route POST /api/interview
 * @desc Controller to generate resume PDF based on user self description, job description and resume content. It uses AI to generate the PDF content and then converts it to a PDF buffer.
 * @access private
 */

async function generateResumePdfController(req, res) {
  try {
    const { interviewReportId } = req.params;
    const interviewReport = await interviewReportModel.findById(interviewReportId);

    if (!interviewReport) {
      return res.status(404).json({
        message: "Interview report not found"
      });
    }

    const { resumeText, selfDescription, jobDescription } = interviewReport;

    const pdfBuffer = await generateResumePdf({ 
      resume: resumeText, 
      selfDescription, 
      jobDescription 
    });

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=resume_${interviewReportId}.pdf`,
    });
    
    res.status(200).send(pdfBuffer);
  } catch (error) {
    console.error("Resume PDF generation error:", error);
    res.status(500).json({
      message: error.message || "Failed to generate resume PDF"
    });
  }
}


module.exports = { generateInterviewReportController, getInterviewReportsByIdController, getAllInterviewReportsController, generateResumePdfController };