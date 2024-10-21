import app from './app';

import connectWithDb from './config/db';

// connect with databases
connectWithDb();

app.listen(process.env.PORT, () => {
  // test
  console.log(`Server is running at port: ${process.env.PORT}`);
});
