import { Request, Response } from "express";
import { BountyService } from "./bounty.service";
import { CreateBountyInput, UpdateBountyInput } from "./bounty.types";

const bountyService = new BountyService();

export class BountyController {
  async createBounty(req: Request, res: Response) {
    try {
      const { title, description, budget, initialCode } =
        req.body as CreateBountyInput;
      // In a real app, posterId would come from authenticated user context
      const posterId =
        (req.headers["x-user-id"] as string) || "default-poster-id";

      if (!title || !description || !budget || !initialCode) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const bounty = await bountyService.createBounty(
        { title, description, budget, initialCode },
        posterId,
      );
      res.status(201).json(bounty);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async getBounties(req: Request, res: Response) {
    try {
      const bounties = await bountyService.getBounties();
      res.status(200).json(bounties);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async getBountyById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid bounty ID" });
      }
      const bounty = await bountyService.getBountyById(id);
      if (!bounty) {
        return res.status(404).json({ message: "Bounty not found" });
      }
      res.status(200).json(bounty);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async updateBounty(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid bounty ID" });
      }
      const updateData = req.body as UpdateBountyInput;
      const bounty = await bountyService.updateBounty(id, updateData);
      res.status(200).json(bounty);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async deleteBounty(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        return res
          .status(400)
          .json({ message: "Missing or invalid bounty ID" });
      }
      const bounty = await bountyService.deleteBounty(id);
      res.status(200).json(bounty);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }
}
