/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable no-underscore-dangle */
/* eslint-disable func-names */
import mongoose from 'mongoose';

const nftCacheSchema: mongoose.Schema = new mongoose.Schema(
  {
    cacheType: {
      type: String,
      required: true,
    },
    mint: {
      type: String,
      required: true,
      unique: true,
    },
    data: {
      type: Object,
      required: true,
    },
  },
  { timestamps: true }
);

//

export = mongoose.model('NftCache', nftCacheSchema);
