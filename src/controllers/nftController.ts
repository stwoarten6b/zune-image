import { Request, Response } from "express";
import NftData from "../models/nftCache";

export const mintNft = async (req: Request, res: Response) => {
  try {
    const { 
      wallet, 
      mintAddress, 
      position,
      collection,
      creator,
      innerMetadata,
      name,
      symbol,
      tokenStandard,
      uri,
      updateAuthority,
      mintAuthority,
      freezeAuthority
    } = req.body;
    const newData = new NftData();
    newData.wallet = wallet;
    newData.mintAddress = mintAddress;
    newData.position = position;
    newData.name = name;
    newData.symbol = symbol;
    newData.creator = creator;
    newData.tokenStandard = tokenStandard;
    newData.innerMetadata = innerMetadata;
    newData.uri = uri;
    newData.mintAuthority = mintAuthority;
    newData.updateAuthority = updateAuthority;
    newData.freezeAuthority = freezeAuthority;
    newData.nftCollection = collection;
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