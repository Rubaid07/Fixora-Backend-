import { Router } from 'express';
import { SubmissionController } from './submission.controller';

const router = Router();
const submissionController = new SubmissionController();

// Create a new submission for a specific bounty
router.post("/bounties/:bountyId/submissions", submissionController.createSubmission);

// Get all submissions for a specific bounty
router.get("/bounties/:bountyId/submissions", submissionController.getSubmissionsByBounty);

// Get a single submission by ID
router.get("/submissions/:id", submissionController.getSubmissionById);

// Update a submission by ID
router.put("/submissions/:id", submissionController.updateSubmission);

// Delete a submission by ID
router.delete("/submissions/:id", submissionController.deleteSubmission);

export default router;
