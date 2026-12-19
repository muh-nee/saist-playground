import { readFileSync } from "node:fs";
const deploymentConfigPath = process.env.APP_STARTUP_CONFIG ?? "/etc/service/config.json";
export const deploymentConfig = JSON.parse(readFileSync(deploymentConfigPath, "utf8"));
