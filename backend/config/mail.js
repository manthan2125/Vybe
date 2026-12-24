import nodemailer from "nodemailer";
import dotenv from "dotenv"
dotenv.config()


// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

const sendMail =  async (to, otp) => {
   transporter .sendMail({
        from: process.env.EMAIL,
        to,
        subject: "Reset Ypur Password", 
        html:   <p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>
   })
}

export default sendMail