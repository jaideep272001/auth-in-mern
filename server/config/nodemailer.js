import nodemailer from "nodemailer"
import "dotenv/config"

const users = process.env.SMTP_USER || "95d219001@smtp-brevo.com";
const password = process.env.SMTP_PASS || "WKGOX1xAIzyNhr9a";

const transpoter = nodemailer.createTransport({
    host : "smtp-relay.brevo.com",
    port : 587,
    secure : false,
    auth : {
        user : users,
        pass : password 
    }
})

export default transpoter;