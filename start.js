// npm pakker
import express from 'express';
import cors from 'cors';
// npm pakker

import fs from 'fs'
import path from 'path';
import { fileURLToPath } from 'url';

// hent directories
const fileName = fileURLToPath(import.meta.url)
const dirName = path.dirname(fileName)
//

// sette opp server
const app = express();
app.use(cors()); // put cors på serveren
app.use(express.static(path.join(dirName, "Public")))
//

// få filen til gta info
const gtaInfo = JSON.parse(
    fs.readFileSync(path.join(dirName, "json/gtaInfo.json"), "utf-8")
)
//

// endepunkt
app.get("/", (request, response) => {
    response.send("Welcome to our API")
})

app.get("/GTA", (request, response) => {
    response.json(gtaInfo)
})
//

// server start
app.listen(8000, () => {
    console.log("running on http://localhost:8000")
})
//