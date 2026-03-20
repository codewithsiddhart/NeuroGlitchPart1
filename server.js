/**
 * Self-Sabotage Builder — local hosting server
 * © 2026 NeuroGlitch. All Rights Reserved.
 * NeuroGlitch is an independent game development and software initiative. This project,
 * including the game "Self-Sabotage Builder", is the intellectual property of NeuroGlitch.
 * Founders: Siddharth (Discord: perfect_humann), Harshit (Discord: mehuman123).
 * All rights reserved. Unauthorized copying, redistribution, or reproduction is strictly prohibited.
 *
 * Serves the game on localhost:3000 (or 5000). No directory listing.
 * Access from same WiFi via your machine's IP, e.g. http://192.168.1.x:3000
 */

const path = require("path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000; // or set to 5000 if preferred

// Serve static files from the game directory (no directory listing)
app.use(express.static(__dirname, { index: "index.html" }));

// Always serve index.html for root (no file listing)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Self-Sabotage Builder running at http://localhost:${PORT}`);
  console.log(`On same WiFi, try http://<your-ip>:${PORT}`);
});
