export interface Submission {
  id: string;
  bountyId: string;
  solverId: string;
  codeSolution?: string;
  proofLink?: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSubmissionInput {
  bountyId: string;
  codeSolution: string;
  proofLink?: string;
}

export interface UpdateSubmissionInput {
  codeSolution?: string;
  proofLink?: string;
  status?: "PENDING" | "ACCEPTED" | "REJECTED";
}
