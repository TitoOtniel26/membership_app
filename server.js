/**
* Loads environment, connects to DB, configures Passport, and starts the Express app.
*/

import dotenv from 'dotenv';
dotenv.config(); 

import connectDB from './config/db.js';
import configurePassport from './config/passport.js';

const { default: app } = await import('./app.js'); 

await connectDB();

configurePassport();

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});