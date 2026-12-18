import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Unspoken!");
});

app.listen(port, () => {
    console.log(`Server luistert op poort ${port}`);
});