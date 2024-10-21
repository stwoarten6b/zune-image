import express from 'express';
import { neverListedNFTs } from '../controllers/nftController';

const router = express.Router();

router.route('/nft/getListedPerdio').get((req, res) => {});

export = router;
