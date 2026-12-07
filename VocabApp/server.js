import express from 'express';
import 'dotenv/config';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import router from './routes/route.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3232;

const app = express();

app.set("view engine", "ejs");
app.set("views", join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(join(__dirname, 'public')));

const data =
    (await import("../data/vocabulary.json", { with: { type: "json" } })).default || [];

const byId = new Map(data.map((entry) => [entry.id, entry]));
let currentWord = data[0] || null;


app.use(router);

app.use((_req, res) => {
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Application running on http://localhost:${PORT}.`);
});