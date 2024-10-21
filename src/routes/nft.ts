import express from 'express';
import { mintNft } from '../controllers/nftController';

const router = express.Router();

router.route('/nft/mint').post(mintNft);

export = router;
