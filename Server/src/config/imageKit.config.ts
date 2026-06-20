import ImageKit from "imagekit";
import dotenv from 'dotenv'
dotenv.config()
const mykit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUB as string,
  privateKey: process.env.IMAGEKIT_PRIV as string,
  urlEndpoint: process.env.IMAGEKIT_URI as string,

});



export default mykit