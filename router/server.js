import express from "express";
import axios from "axios";

const app = express();

const PORT = 4000;

const EDGES = {
    varanasi: "http://localhost:5001",
    mumbai: "http://localhost:5002",
    delhi: "http://localhost:5003"
};

app.get("/assets/:fileName", async (req, res) => {

    const { fileName } = req.params;

    const city = req.query.city;

    if (!city || !EDGES[city]) {

        return res.status(400).send("Invalid city");

    }

    try {

        console.log(`Routing request to ${city}`);

        const response = await axios.get(

            `${EDGES[city]}/assets/${fileName}`,

            {

                responseType: "arraybuffer"

            }

        );

        res.setHeader(

            "Content-Type",

            response.headers["content-type"]

        );

        res.send(response.data);

    }

    catch (err) {

        console.log(err.message);

        res.status(404).send("File not found");

    }

});

app.listen(PORT, () => {

    console.log(`🌍 Router running on ${PORT}`);

});