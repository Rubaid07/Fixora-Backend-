import { Request, Response } from "express";
import { SubmissionService } from "./submission.service";
import {
  CreateSubmissionInput,
  UpdateSubmissionInput,
} from "./submission.types";

const submissionService = new SubmissionService();

export class SubmissionController {
  async createSubmission(req: Request, res: Response) {
    try {
      const { bountyId, codeSolution, proofLink } =
        req.body as CreateSubmissionInput;
      // In a real app, solverId would come from authenticated user context
      const solverId =
        (req.headers["x-user-id"] as string) || "default-solver-id";

      if (!bountyId || !codeSolution) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const submission = await submissionService.createSubmission(
        { bountyId, codeSolution, proofLink },
        solverId,
      );
      res.status(201).json(submission);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async getSubmissionsByBounty(req: Request, res: Response) {
    try {
      const { bountyId } = req.params;
      if (!bountyId || typeof bountyId !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid bounty ID" });
      }
      const submissions =
        await submissionService.getSubmissionsByBountyId(bountyId);
      res.status(200).json(submissions);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async getSubmissionById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid submission ID" });
      }

      // For security, only expose codeSolution if bounty status allows
      // This requires fetching bounty status, which would typically be done in the service layer
      // For now, we'll assume the bounty status is passed or fetched here (simplified)
      const bountyStatus:
        | "OPEN"
        | "SUBMITTED"
        | "ACCEPTED"
        | "TESTING"
        | "DISPUTED"
        | "COMPLETED"
        | "CANCELLED" = "OPEN";

      const submission = await submissionService.getSubmissionWithCodeSolution(
        id,
        bountyStatus,
      );

      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }
      res.status(200).json(submission);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async updateSubmission(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid submission ID" });
      }
      const updateData = req.body as UpdateSubmissionInput;
      const submission = await submissionService.updateSubmission(
        id,
        updateData,
      );
      res.status(200).json(submission);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async deleteSubmission(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid submission ID" });
      }
      const submission = await submissionService.deleteSubmission(id);
      res.status(200).json(submission);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }
}
