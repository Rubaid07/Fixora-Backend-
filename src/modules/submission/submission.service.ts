import { prisma } from "../../lib/prisma";
import {
  CreateSubmissionInput,
  UpdateSubmissionInput,
  Submission,
} from "./submission.types";

export class SubmissionService {
  async createSubmission(
    data: CreateSubmissionInput,
    solverId: string,
  ): Promise<Submission> {
    // In a real application, you would add validation and more robust error handling
    const submission = await prisma.submission.create({
      data: {
        ...data,
        solverId,
        status: "PENDING",
      },
    });
    return submission as Submission;
  }

  async getSubmissionsByBountyId(bountyId: string): Promise<Submission[]> {
    const submissions = await prisma.submission.findMany({
      where: { bountyId },
    });
    return submissions as Submission[];
  }

  async getSubmissionById(id: string): Promise<Submission | null> {
    const submission = await prisma.submission.findUnique({
      where: { id },
    });
    return submission as Submission | null;
  }

  async updateSubmission(
    id: string,
    data: UpdateSubmissionInput,
  ): Promise<Submission> {
    const submission = await prisma.submission.update({
      where: { id },
      data,
    });
    return submission as Submission;
  }

  async deleteSubmission(id: string): Promise<Submission> {
    const submission = await prisma.submission.delete({
      where: { id },
    });
    return submission as Submission;
  }

  // Security Rule: Never expose codeSolution unless BountyStatus is ACCEPTED or higher.
  async getSubmissionWithCodeSolution(
    id: string,
    bountyStatus:
      | "OPEN"
      | "SUBMITTED"
      | "ACCEPTED"
      | "TESTING"
      | "DISPUTED"
      | "COMPLETED"
      | "CANCELLED",
  ): Promise<Submission | null> {
    if (
      bountyStatus === "ACCEPTED" ||
      bountyStatus === "TESTING" ||
      bountyStatus === "DISPUTED" ||
      bountyStatus === "COMPLETED"
    ) {
      const submission = await prisma.submission.findUnique({
        where: { id },
        select: {
          id: true,
          bountyId: true,
          solverId: true,
          codeSolution: true, // Only include if accepted or higher
          proofLink: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      return submission as Submission | null;
    } else {
      // For other statuses, do not expose codeSolution
      const submission = await prisma.submission.findUnique({
        where: { id },
        select: {
          id: true,
          bountyId: true,
          solverId: true,
          proofLink: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      // Manually cast to include codeSolution as undefined to match the interface type if it's not present
      return submission
        ? ({ ...submission, codeSolution: undefined } as Submission)
        : null;
    }
  }
}
