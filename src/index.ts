import express from "express";
import type { Application, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
const app: Application = express();
const PORT = process.env.PORT || 7000;

// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  return res.send("It's working 🙌");
});

// Array of quotes
const quotes = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Innovation distinguishes between a leader and a follower. - Steve Jobs",
  "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
  "Stay hungry, stay foolish. - Steve Jobs",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "It is during our darkest moments that we must focus to see the light. - Aristotle",
  "Whoever is happy will make others happy too. - Anne Frank",
  "You will face many defeats in life, but never let yourself be defeated. - Maya Angelou",
  "The purpose of our lives is to be happy. - Dalai Lama",
  "Life is what happens when you're busy making other plans. - John Lennon"
];

// Single random quote
app.get("/quote", (req: Request, res: Response) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  return res.json({ quote: randomQuote });
});

// All quotes as array
app.get("/quotes", (req: Request, res: Response) => {
  // Return shuffled array for random order on refresh
  const shuffledQuotes = [...quotes].sort(() => Math.random() - 0.5);
  return res.json({ quotes: shuffledQuotes });
});


app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));


