import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());

app.get("/api/countries", async (req, res) => {
  try {
    const response = await fetch(process.env.COUNTRIES_API_URL, {
      headers: {
        Authorization: `Bearer ${process.env.COUNTRIES_API_KEY}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Kunne ikke hente land fra API-et",
      });
    }

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: "Noe gikk galt på serveren",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server kjører på http://localhost:${PORT}`);
});
