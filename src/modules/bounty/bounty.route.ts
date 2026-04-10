import { Router } from 'express';
import { BountyController } from './bounty.controller';

const router = Router();
const bountyController = new BountyController();

router.post('/', bountyController.createBounty);
router.get('/', bountyController.getBounties);
router.get('/:id', bountyController.getBountyById);
router.put('/:id', bountyController.updateBounty);
router.delete('/:id', bountyController.deleteBounty);

export default router;
