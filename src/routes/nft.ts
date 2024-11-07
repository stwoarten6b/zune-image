import express from 'express';
import { allNfts, burnToken, fullData, mintNft, updateOwner } from '../controllers/nftController';

const router = express.Router();

router.route('/nft/mint').post(mintNft);
router.route('/nft/all').get(allNfts);
router.route("/nft/metadata").post(fullData);
router.route('/nft/metadata/update').post(updateOwner);
router.route('/nft/burn').post(burnToken);

export = router;
