import { log } from "console";
import dotenv from "dotenv";
import app from "./server.ts";
import connectDb from "./config/dataBase.ts";
dotenv.config();
connectDb()
const port = process.env.PORT;


app.listen(port, () => {
  log(`Server runnning on port ${port}`);
});
