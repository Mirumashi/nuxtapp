// import type { Config } from 'drizzle-kit';
// import * as dotenv from 'dotenv';
// dotenv.config();

// export default {
//   schema: './server/database/schema.ts',
//   out: './drizzle',
//   dialect: 'mysql',
//   dbCredentials: {
//     url: process.env.DATABASE_URL!,
//   },
// } satisfies Config// ;

import 'dotenv/config'

import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  out: './server/database/migrations',
  schema: './server/database/schema.ts',
  dialect: 'mysql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})