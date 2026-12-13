// The only place that reads process.env. Everything else imports `config`.
// If .env exists in the working directory, it is loaded here (Node's built-in loader, no dotenv).

import { existsSync } from "node:fs";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

const missing: string[] = [];

const readRequired = (name: string): string => {
  const value = process.env[name]?.trim();
  if (!value) {
    missing.push(name);
    return "";
  }
  return value;
};

const readPort = (name: string): number => {
  const value = readRequired(name);
  if (value === "") return 0; // already listed as missing
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid environment variable ${name}: "${value}" is not a valid port`);
  }
  return port;
};

export const config = {
  port: readPort("PORT"),
} as const;

// Fail fast, listing every missing variable at once
if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}
