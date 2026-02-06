import { log } from "console";
import { config } from "dotenv";
import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport/index.js";
config();

const eMailer = nodemailer.createTransport({
 service: "gmail",
 host: "smtp.gmail.com",
 port: 587,
  secure: false,
  auth: {
    user: process.env.GOOGLE_USER,
    pass: process.env.GOOGLE_KEY,
  },
} as SMTPTransport.Options);

eMailer.verify((err, success) => {
  if (err) {
    log("Connection To SMTP failed :", err);
  } else {
    success;
    log("SMTP ready to Send Messages");
  }
});

export default eMailer;
