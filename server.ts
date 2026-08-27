import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // API routes
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, projectType, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      // Check for Web3Forms Access Key (Easier alternative to Gmail App Passwords)
      if (process.env.WEB3FORMS_ACCESS_KEY) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: process.env.WEB3FORMS_ACCESS_KEY,
            name: name,
            email: email,
            subject: `New Portfolio Inquiry from ${name} - ${projectType || "General"}`,
            message: message,
          }),
        });

        const result = await response.json();
        if (result.success) {
          return res.status(200).json({ success: true, message: "Message sent successfully via Web3Forms!" });
        } else {
          return res.status(500).json({ error: `Web3Forms Error: ${result.message}` });
        }
      }

      // Check if email credentials are provided (Fallback to Nodemailer)
      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.error("Missing EMAIL_USER or EMAIL_PASS environment variables.");
        return res.status(500).json({ error: "Email service is not configured. Please add WEB3FORMS_ACCESS_KEY in Settings." });
      }

      // Create a Nodemailer transporter using Gmail
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // Email content
      const mailOptions = {
        from: `"${name}" <${email}>`,
        to: "sumaiyatanzimmysha@gmail.com", // Recipient
        replyTo: email,
        subject: `New Portfolio Inquiry from ${name} - ${projectType || "General"}`,
        text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType || "Not specified"}\n\nMessage:\n${message}`,
        html: `
          <h3>New Inquiry from your Portfolio</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Project Type:</strong> ${projectType || "Not specified"}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        `,
      };

      // Send email
      await transporter.sendMail(mailOptions);

      res.status(200).json({ success: true, message: "Message sent successfully!" });
    } catch (error: any) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: `Failed to send message: ${error.message}` });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
