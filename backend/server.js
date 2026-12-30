require("dotenv").config({ path: __dirname + "/.env" }); // secret settings
const express = require("express");
const { rateLimit } = require("express-rate-limit");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "../frontend"))); // serves the website

const mailer = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

// Spam protection: at most 5 tries per visitor every 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { message: "Too many messages. Please try again later." },
});

app.post("/api/contact", limiter, async (req, res) => {
  const body = req.body || {};
  // Hidden "website" field: people leave it empty, many bots fill it
  if (body.website)
    return res.status(400).json({ message: "Message rejected." });

  // Check again here, because browser checks can be skipped
  const clean = (value) => (typeof value === "string" ? value.trim() : "");
  const name = clean(body.name),
    email = clean(body.email);
  const subject = clean(body.subject),
    message = clean(body.message);
  if (!name || !email || !subject || !message)
    return res.status(400).json({ message: "Please fill in all fields." });
  if (!/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email))
    return res
      .status(400)
      .json({ message: "Please enter a valid email address." });
  if (
    name.length > 80 ||
    email.length > 120 ||
    subject.length > 150 ||
    message.length > 3000
  )
    return res.status(400).json({ message: "One of the fields is too long." });

    console.log("User set:", Boolean(process.env.EMAIL_USER), "Password length:", (process.env.EMAIL_PASS || "").length);

  try {
    await mailer.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `Website enquiry: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    res.json({ message: "Thank you. Your message has been sent." });
  } catch (error) {
    console.error(error.message);
    res
      .status(500)
      .json({ message: "Message not sent. Please try again or use WhatsApp." });
  }
});

// Run a server on your computer; on Vercel, just share the app
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Open http://localhost:${port}`));
}
module.exports = app;
