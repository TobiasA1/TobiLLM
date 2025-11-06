import ImageKit from "imagekit";
import dotenv from "dotenv";
dotenv.config();

const mykit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUB as string,
  privateKey: process.env.IMAGEKIT_PRIV as string,
  urlEndpoint: process.env.IMAGEKIT_URI as string,
});

mykit
  .upload({
    file: "SGVsbG8gV29ybGQ=", // "Hello World" in base64
    fileName: "test.txt",
  })
  .then((res) => console.log("✅ Upload success:", res.url))
  .catch((err) => console.error("❌ Upload failed:", err));

console.log(mykit);