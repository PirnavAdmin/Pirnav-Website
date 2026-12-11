import { buildApiUrl } from "../../config/api";

export const INTERVIEW_FEEDBACK_API = buildApiUrl("InterviewFeedback/all");
export const INTERVIEW_FEEDBACK_BASE_API = buildApiUrl("InterviewFeedback");
export const INTERVIEW_FEEDBACK_ADMIN_DECISION_API = buildApiUrl("InterviewFeedback/admin-decision");

export const getDecisionValue = (feedback) =>
  feedback.adminDecision ||
  feedback.recommendation ||
  feedback.recommendedDecision ||
  feedback.interviewerDecision ||
  feedback.interviewerRecommendation ||
  feedback.managerDecision ||
  feedback.managerRecommendation ||
  feedback.result ||
  feedback.finalResult ||
  feedback.finalDecision ||
  feedback.decision ||
  feedback.status ||
  "Pending";
