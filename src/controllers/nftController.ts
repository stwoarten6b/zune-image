import { Request, Response } from "express";
import NftData from "../models/nftCache";

export const mintNft = async (req: Request, res: Response) => {
  try {
    const newData = new NftData({
        wallet: req.body.wallet,
        mintAddress: req.body.mintAddress,
        position: req.body.position,
        name: req.body.name,
        symbol: req.body.symbol,
        creator: req.body.creator,
        tokenStandard: req.body.tokenStandard,
        innerMetadata: req.body.innerMetadata,
        uri: req.body.uri,
        mintAuthority: req.body.mintAuthority,
        updateAuthority: req.body.updateAuthority,
        freezeAuthority: req.body.freezeAuthority,
        nftCollection: req.body.collection,
    });

    await newData.save();
    res.json(newData);
} catch (error) {
    res.status(500).json(error);
}
}

export const allNfts = async (req: Request, res: Response) => {
  try {
    const nfts = await NftData.find();
    res.json(nfts);
  } catch (error) {
    res.status(500).json(error);
  }
}

export const fullData = async (req: Request, res: Response) => {
  try {
    const { position } = req.body;
    NftData.findOne({position})
      .then(nftData => {
        if(nftData) res.json(nftData);
        else res.status(400).json({ error: "Request data is invalid or missing." })
      })
      .catch(err => res.status(500).json(err));
  } catch (error) {
    res.status(500).json(error);
  }
}