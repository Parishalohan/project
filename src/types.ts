export interface UserData {
  name: string;
  educationLevel: string;
  skills: string[];
  interests: string[];
  academicMarks: {
    subject: string;
    score: number;
  }[];
}

export interface CareerRecommendation {
  careerPath: string;
  matchPercentage: number;
  description: string;
  pros: string[];
  cons: string[];
  skillsToAcquire: string[];
  salaryRange: string;
  futureOutlook: string;
}

export interface RecommendationResponse {
  recommendations: CareerRecommendation[];
  summary: string;
  skillAnalysis: {
    skill: string;
    relevance: number;
  }[];
}
