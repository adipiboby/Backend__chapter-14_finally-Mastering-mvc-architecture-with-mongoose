import crypto from "crypto"
import { readFile } from "fs/promises"

const data = await readFile("./hi.js")

const hash = crypto.createHash("sha256").update(data).digest("hex")
console.log(hash);