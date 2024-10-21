import { Request, Response } from "express";

export const mintNft = async (req: Request,res: Response) => {
  const { wallet, mintAddress, position } = req.body;
  console.log({ wallet, mintAddress, position })
  res.json("success")
}