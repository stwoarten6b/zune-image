/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-var-requires */
import express from 'express';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import cors from 'cors';
import 'dotenv/config';

// for swagger documentation

import swaggerMiddleware from './utils/swagger';

// import all routes here
import nft from './routes/nft';

import errorHandler from './middlewares/errorHanlder';

const app: express.Application = express();

// regular middleware
app.use(express.json({ limit: '50mb' }));
app.use(
  express.urlencoded({
    extended: true,
    limit: '50mb',
  })
);
// cookies and file middleware
app.use(cookieParser());

// cors middleware
const whitelist = [
  'http://localhost:3000',
  '*',
];

const corsOptions: cors.CorsOptions = {
  credentials: true,
  origin: whitelist,
};
// app.use(cors(corsOptions));
app.get('/', (req, res) => {
  res.send('BE is running');
})
app.use(cors(corsOptions));
// router middleware
app.use('/api', nft);

// swagger middleware
swaggerMiddleware(app);

// error handler middleware
app.use(errorHandler);
// export app js
export = app;
