import express from 'express';
import { allNfts, mintNft } from '../controllers/nftController';

const router = express.Router();

router.route('/nft/mint').post(mintNft);
router.route('/nft/all').get(allNfts);

export = router;
