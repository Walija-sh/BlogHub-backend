const nodemailer = require("nodemailer");



const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendOTP = async (email, code) => {
  await transporter.sendMail({
    from: '"BlogHub" <no-reply@bloghub.com>',
    to: email,
    subject: "Your BlogHub OTP Code",
    text: `Your OTP code is: ${code}`,
    html: `<h2>Your OTP code is:</h2><p><b>${code}</b></p>`,
  });
};

module.exports = { sendOTP };
