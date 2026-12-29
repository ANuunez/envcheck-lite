#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const envPath = path.resolve(process.cwd(), args[0] || '.env');
const examplePath = path.resolve(process.cwd(), args[1] || '.env.example');

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  const vars = {};

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;

    const key = line.slice(0, eqIndex).trim();
    const value = line.slice(eqIndex + 1).trim();
    if (key) {
      vars[key] = value;
    }
  }

  return vars;
}

const exampleVars = parseEnvFile(examplePath);
if (!exampleVars) {
  console.error(`Error: Example file not found at ${examplePath}`);
  process.exit(1);
}

const envVars = parseEnvFile(envPath);
if (!envVars) {
  console.error(`Error: Environment file not found at ${envPath}`);
  process.exit(1);
}

const requiredKeys = Object.keys(exampleVars);
const missing = [];
const empty = [];

for (const key of requiredKeys) {
  if (!(key in envVars)) {
    missing.push(key);
  } else if (envVars[key] === '') {
    empty.push(key);
  }
}

if (missing.length === 0 && empty.length === 0) {
  console.log(`OK: All ${requiredKeys.length} required environment variables are set.`);
  process.exit(0);
}

if (missing.length > 0) {
  console.error('Missing variables:');
  missing.forEach((key) => console.error(`  - ${key}`));
}

if (empty.length > 0) {
  console.error('Empty variables:');
  empty.forEach((key) => console.error(`  - ${key}`));
}

process.exit(1);