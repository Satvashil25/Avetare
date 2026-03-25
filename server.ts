import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock API for Lead Capture
  app.post("/api/leads", (req, res) => {
    console.log("New Lead Received:", req.body);
    res.json({ success: true, message: "Lead captured successfully" });
  });

  // Mock API for OTP
  app.post("/api/auth/send-otp", (req, res) => {
    const { mobile } = req.body;
    console.log(`Sending OTP to ${mobile}`);
    res.json({ success: true, otpSent: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
