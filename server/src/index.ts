import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { db } from "./db/client.js";
import { developers, contactMessages } from "./db/schema.js";
import { desc, eq } from "drizzle-orm";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === "production";

const app = express();
const PORT = Number(process.env.PORT) || 8000;
const HOST = isProduction ? "0.0.0.0" : "localhost";

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/developers", async (req, res) => {
  try {
    const { fullName, email, country, githubUrl, yearsExperience, languages, bio } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ error: "Full name and email are required." });
    }

    const existing = await db.query.developers.findFirst({
      where: eq(developers.email, email),
    });
    if (existing) {
      return res.status(409).json({ error: "This email is already registered." });
    }

    const [created] = await db
      .insert(developers)
      .values({
        fullName,
        email,
        country: country || null,
        githubUrl: githubUrl || null,
        yearsExperience: yearsExperience ?? null,
        languages: Array.isArray(languages) ? languages : [],
        bio: bio || null,
      })
      .returning();

    res.status(201).json(created);
  } catch (err) {
    console.error("Failed to register developer:", err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

app.get("/api/developers", async (_req, res) => {
  try {
    const all = await db.query.developers.findMany({
      orderBy: desc(developers.createdAt),
      limit: 100,
    });
    res.json(all);
  } catch (err) {
    console.error("Failed to list developers:", err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    const [created] = await db
      .insert(contactMessages)
      .values({ name, email, message })
      .returning();
    res.status(201).json(created);
  } catch (err) {
    console.error("Failed to save contact message:", err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

if (isProduction) {
  const clientDist = path.resolve(__dirname, "../../client/dist");
  app.use(express.static(clientDist));
  app.get(/^(?!\/api\/).*/, (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.listen(PORT, HOST, () => {
  console.log(`API server running at http://${HOST}:${PORT}`);
});
