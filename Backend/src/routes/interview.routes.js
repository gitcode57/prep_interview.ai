const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const interviewController = require('../controller/interview.Controller')
const interviewRouter = express.Router();
const upload = require('../middleware/file.middleware')
/**
 * @route POST /api/interview
 * @desc Generate an interview report based on candidate's resume, self-description, and job description
 * @access private
 */
interviewRouter.post('/', authMiddleware, upload.single('resume'), interviewController.generateInterviewReportController)


/**
 * @route GET /api/interview/report/interviewId
 * @desc Getinterview reports by interviewId
 * @access private
 */
interviewRouter.get('/report/:interviewId', authMiddleware, interviewController.getInterviewReportsByIdController);

/**
 * 
    * @route GET /api/interview/report/interviewId
    * @desc Get all interview reports by interviewId
    * @access private
 */

interviewRouter.get('/reports', authMiddleware, interviewController.getAllInterviewReportsController);


/**
 * @route POST /api/interview/resume/:interviewReportId/pdf
 * @desc Generate resume PDF by interviewReportId
 * @access private
 */
interviewRouter.post('/resume/pdf/:interviewReportId', authMiddleware, interviewController.generateResumePdfController);

module.exports = interviewRouter;