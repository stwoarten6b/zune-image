import express from 'express';
import { allNfts, fullData, mintNft } from '../controllers/nftController';

const router = express.Router();

router.route('/nft/mint').post(mintNft);
router.route('/nft/all').get(allNfts);
router.route("/nft/metadata").post(fullData);

export = router;
