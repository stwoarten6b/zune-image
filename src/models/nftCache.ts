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
    innerMetadata: {
      type: Object,
    },
    name: {
      type: String,
      required: true
    },
    symbol: {
      type: String,
      required: true
    },
    uri: {
      type: String,
    },
    creator: {
      type: Array,
    },
    tokenStandard: {
      type: Number,
      required: true
    },
    nftCollection: {
      type: Object
    },
    updateAuthority: {
      type: String,
    },
    mintAuthority: {
      type: String,
    },
    freezeAuthority: {
      type: String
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