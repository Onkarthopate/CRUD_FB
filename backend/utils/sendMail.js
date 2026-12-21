import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.USER_PASS
    }
});


export const sendMailService = async ({ email, subject, html }) => {

  const response =  await transporter.sendMail({
        from: process.env.USER_EMAIL,
        to: email,
        subject,
        html
    });
    console.log("Email sent:", response.messageId);
    


    return response;
}