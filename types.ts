
export interface Certificate {
  id: string;
  studentName: string;
  degreeName: string;
  institution: string;
  issueDate: string;
  grade: string;
  hash: string;
  transactionId: string;
  skills: string[];
  description?: string;
}

export enum UserRole {
  ISSUER = 'ISSUER',
  STUDENT = 'STUDENT',
  VERIFIER = 'VERIFIER'
}

export interface VerificationResult {
  isValid: boolean;
  certificate?: Certificate;
  aiAudit?: string;
  confidenceScore: number;
}
