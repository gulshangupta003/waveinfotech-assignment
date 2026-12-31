import { FullConfig } from "@playwright/test";
import path from "node:path";
import fs from "fs";

async function globalSetup(config: FullConfig) {
    console.log("Running global setup...");

    const allureDir = path.resolve("allure-results");
    if (!fs.existsSync(allureDir)) fs.mkdirSync(allureDir, { recursive: true });    
}

export default globalSetup;