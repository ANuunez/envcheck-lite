# envcheck-lite

A lightweight, zero-dependency CLI utility that validates your `.env` file against `.env.example` to catch missing or empty environment variables before running or deploying an application.

## Why?

Missing environment variables are one of the most common causes of broken local setups and failed deployments. `envcheck-lite` solves this with a single script and zero external dependencies—easy to drop into any Node.js project or CI/CD pipeline.

## Usage

Run directly with Node.js (v16+):

```bash
node index.js
