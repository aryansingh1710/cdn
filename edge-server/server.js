import express from "express";
import axios from "axios";

const app = express();

const PORT = 5001;
const ORIGIN = "http://localhost:5000";

// In-memory cache
const cache = {};

app.get("/assets/:fileName", async (req, res) => {
    const { fileName } = req.params;

    // Cache HIT
    if (cache[fileName]) {
        console.log(`✅ Cache HIT -> ${fileName}`);

        res.setHeader(
            "Content-Type",
            cache[fileName].contentType
        );

        return res.send(cache[fileName].data);
    }

    console.log(`❌ Cache MISS -> ${fileName}`);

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
            contentType: response.headers["content-type"]
        };

        console.log(`📦 Stored ${fileName} in Cache`);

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
    console.log(`🚀 Edge Server running on ${PORT}`);
});