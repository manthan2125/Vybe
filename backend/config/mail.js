import nodemailer from "nodemailer";
import dotenv from "dotenv"
dotenv.config()



const email = process.env.EMAIL?.trim();
const password = process.env.EMAIL_PASS?.replace(/\s/g, "");   // removing white spaces it cleans the string

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true,
  auth: {
    user: email,
    pass: password,
  },
});

const sendMail =  async (to, otp) => {
    try {
        await transporter .sendMail({
        from: email,
        to: to,
        subject: "Reset Your Password", 
        html: `<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`
   })
    } catch (error) {
        console.error("Error sending email:", error);
        throw error;
    }  
}

export default sendMail