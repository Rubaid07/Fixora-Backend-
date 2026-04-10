import { prisma } from "../../lib/prisma";
import { CreateBountyInput, UpdateBountyInput, Bounty } from "./bounty.types";

export class BountyService {
  async createBounty(
    data: CreateBountyInput,
    posterId: string,
  ): Promise<Bounty> {
    // In a real application, you would add validation and more robust error handling
    const bounty = await prisma.bounty.create({
      data: {
        ...data,
        posterId,
        status: "OPEN",
      },
    });
    return bounty as Bounty;
  }

  async getBounties(): Promise<Bounty[]> {
    const bounties = await prisma.bounty.findMany();
    return bounties as Bounty[];
  }

  async getBountyById(id: string): Promise<Bounty | null> {
    const bounty = await prisma.bounty.findUnique({
      where: { id },
    });
    return bounty as Bounty | null;
  }

  async updateBounty(id: string, data: UpdateBountyInput): Promise<Bounty> {
    const bounty = await prisma.bounty.update({
      where: { id },
      data,
    });
    return bounty as Bounty;
  }

  async deleteBounty(id: string): Promise<Bounty> {
    const bounty = await prisma.bounty.delete({
      where: { id },
    });
    return bounty as Bounty;
  }
}
