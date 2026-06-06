const nodemailer = require("nodemailer");
const { smtp_Username, smrt_Password } = require("../secret");

console.log("Email:", process.env.EMAIL);
console.log("Password:", process.env.PASSWORD);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, 
  auth: {
    user: smtp_Username,
    pass: smrt_Password,
  },
});


const emailWithNodemailer=async(mailData)=>{
  try {
     const mailOptions={
    from: smtp_Username,
    to: mailData.email,
    subject: mailData.subject,
    html: mailData.html, 

   }
   const info=transporter.sendMail(mailOptions);
   console.log("the mail is sent of", info.response)
    
  } catch (error) {
    console.log("the donot sent the email",error);
     throw error;
  }
 
};

module.exports={emailWithNodemailer}