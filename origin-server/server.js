import express from "express";
import path from "path";

const app = express();

const PORT = 5000;

app.use("/assets", express.static(path.join(process.cwd(), "assets")));

app.listen(PORT, () => {
    console.log(`Origin Server running on ${PORT}`);
});