/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable no-underscore-dangle */
/* eslint-disable func-names */
import mongoose from 'mongoose';

const nftCacheSchema: mongoose.Schema = new mongoose.Schema(
  {
    wallet: {
      type: String,
      required: true,
    },
    mintAddress: {
      type: String,
      required: true,
      unique: true,
    },
    position: {
      type: String,
      required: true,
    },
    status: {
      type: Boolean,
      required: true,
      default: true
    }
  },
  { timestamps: true }
);

//

const NftData = mongoose.model('NftCache', nftCacheSchema);
export default NftData;