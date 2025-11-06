import { log } from "console";
import mongoose, { MongooseError } from "mongoose";
import { config } from "dotenv";
config()
const uri = process.env.DATABASE_URI;
async function connectDb() {
  try {
    await mongoose.connect(uri as string).catch((err) => {
      console.log(err.message)
    })
    log(`Connection to database is successful`);
  } catch (error) {
    if (error instanceof MongooseError) {
      return log(error.message);
    }
  }
}

export default connectDb;
