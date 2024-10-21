import { WalletUtils } from '../services/wallet';
import bigPromise from '../middlewares/bigPromise';
import { IGetNodeAuthInfoRequest } from '../utils/typesAndInterfaces';
import RedisPubSub from '../services/redisPubSub';
/**
 * @swagger
 * /nft/nftStatus:
 *   post:
 *     summary: Checks if the provided NFTs have never been listed on the market
 *     tags:
 *       - NFT
 *     description: This endpoint checks a list of NFTs to determine if they have never been listed. Requires an API key to access the node.
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - mints
 *             properties:
 *               mints:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Array of mint addresses to check for listing status.
 *     responses:
 *       200:
 *         description: Successfully retrieved listing status for provided mints.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mintWithMeta:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       mint:
 *                         type: string
 *                         description: The mint address of the NFT.
 *                       streak:
 *                         type: string
 *                         format: date-time
 *                         nullable: true
 *                         description: The date the NFT was last buy, null if the streak is interrupted by a sell.
 *                       neverListed:
 *                         type: boolean
 *                         description: Indicates whether the NFT has never been listed.
 *       400:
 *         description: Bad request due to missing or empty mints array.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *       401:
 *         description: Unauthorized access, missing or invalid API key.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 * securityDefinitions:
 *   ApiKeyAuth:
 *     type: apiKey
 *     in: header
 *     name: api-key
 */

export const neverListedNFTs = bigPromise(
  async (req: IGetNodeAuthInfoRequest, res) => {
    const { mints, webhookUrl } = req.body;
    if (!mints || mints.length === 0 || !webhookUrl) {
      return res.status(400).json({
        status: 'error',
        message: 'No mints provided or webhookUrl',
      });
    }
    try {
      await RedisPubSub.getInstance().publishData({
        mints,
        webhookUrl,
        reqNode: req.node,
      });

      return res.status(200).json({
        message: 'Started processing NFTs',
      });
    } catch (error: any) {
      console.error('Error processing NFT mints:', error);
      return res.status(500).json({
        status: 'error',
        message: `Internal server error${error.message}`,
      });
    }
  }
);
