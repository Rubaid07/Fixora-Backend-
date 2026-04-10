import express, { Application, Request, Response } from "express";
import authRouter from "./modules/auth/auth.route";
import bountyRouter from "./modules/bounty/bounty.route";
import submissionRouter from "./modules/submission/submission.route";

export const app: Application = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/bounties", bountyRouter);
app.use("/api/submissions", submissionRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript + Express!");
});
