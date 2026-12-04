import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });

const { seedWorkbenchDatabase } = await import("../lib/workbench-db/seed");

const force = process.argv.includes("--force");
const result = await seedWorkbenchDatabase(force);
console.log(result);
