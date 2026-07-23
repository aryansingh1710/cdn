import express from "express";
import axios from "axios";

const app = express();

const PORT = 5001;
const ORIGIN = "http://localhost:5000";

// In-memory Cache
const cache = {};

// Cache expiry time (30 sec)
const TTL = 30000;

app.get("/assets/:fileName", async (req, res) => {
    const { fileName } = req.params;

    // Check if file exists in cache
    if (cache[fileName]) {

        // Cache is still valid
        if (Date.now() < cache[fileName].expiresAt) {

            console.log("✅ Cache HIT");

            res.setHeader(
                "Content-Type",
                cache[fileName].contentType
            );

            return res.send(cache[fileName].data);
        }

        // Cache expired
        console.log("⌛ Cache Expired");

        delete cache[fileName];
    }

    console.log("❌ Cache MISS");

    try {

        const response = await axios.get(
            `${ORIGIN}/assets/${fileName}`,
            {
                responseType: "arraybuffer"
            }
        );

        // Store in cache
        cache[fileName] = {

            data: response.data,

            contentType: response.headers["content-type"],

            expiresAt: Date.now() + TTL

        };

        console.log("📦 Stored in Cache");

        res.setHeader(
            "Content-Type",
            response.headers["content-type"]
        );

        res.send(response.data);

    } catch (err) {

        console.log(err.message);

        res.status(404).send("File not found");

    }

});

app.listen(PORT, () => {
    console.log(`🚀 Varanasi Edge Server running on ${PORT}`);
});