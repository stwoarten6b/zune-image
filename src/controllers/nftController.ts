import { Request, Response } from "express";
import NftData from "../models/nftCache";
import { findSourceMap } from "module";

export const mintNft = async (req: Request, res: Response) => {
  try {
    const { wallet, mintAddress, position } = req.body;
    const newData = new NftData();
    newData.wallet = wallet;
    newData.mintAddress = mintAddress;
    newData.position = position;
    newData.save()
      .then(nftData => res.json(nftData))
      .catch(err => res.status(500).json(err))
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