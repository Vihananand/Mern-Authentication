import nodemailer from "nodemailer";
import "dotenv/config";

const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    }
});

async function testSMTP() {
    try {
        await transporter.verify();
        console.log("✅ Server is ready to send emails");
    } catch (error) {
        console.error("❌ SMTP connection failed:", error.message);
    }
}

testSMTP();
export default transporter;