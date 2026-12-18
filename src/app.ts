import express from "express";
import { MongoClient } from "mongodb";

const app = express();
const port = Number(process.env.PORT ?? 3000);
const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
    throw new Error("MONGO_URL ontbreekt");
}

const client = new MongoClient(mongoUrl);
const database = client.db("unspoken");
const thoughts = database.collection("thoughts");

const version = {
    version: process.env.APP_VERSION ?? "dev",
    buildDate: process.env.BUILD_DATE ?? "onbekend",
    startedAt: new Date().toISOString()
};

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
    res.render("index", {
        thoughts: await thoughts.find().sort({ createdAt: -1 }).toArray()
    });
});

app.get("/api/thoughts", async (req, res) => {
    res.json(await thoughts.find().toArray());
});

app.post("/api/thoughts", async (req, res) => {
    const { text, category } = req.body ?? {};

    if (
        typeof text !== "string" ||
        !text.trim() ||
        text.length > 500 ||
        !["Life", "Dreams", "Regrets", "Love"].includes(category)
    ) {
        res.status(400).json({ error: "Invalid thought" });
        return;
    }

    const result = await thoughts.insertOne({
        text: text.trim(),
        category: category,
        createdAt: new Date()
    });

    if (req.is("application/x-www-form-urlencoded")) {
        res.redirect("/");
        return;
    }

    res.status(201).json({ id: result.insertedId });
});

app.get("/api/version", (req, res) => {
    res.json(version);
});

app.get("/api/health", async (req, res) => {
    try {
        await database.command({ ping: 1 }, { timeoutMS: 2000 });

        res.json({
            status: "ok",
            database: "ok"
        });
    } catch {
        res.status(503).json({
            status: "error",
            database: "unreachable"
        });
    }
});

async function start() {
    await client.connect();

    console.log("Verbonden met MongoDB");

    app.listen(port, () => {
        console.log(`Server luistert op poort ${port}`);
    });
}

start().catch(() => {
    console.error("Kan niet verbinden met MongoDB");
    process.exit(1);
});