import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Next.js stores local secrets in .env.local (not .env), so drizzle-kit must
// load that file explicitly to see DATABASE_URL / DATABASE_URL_UNPOOLED.
config({ path: ".env.local" });

// =============================================================================
// DRIZZLE KIT CONFIGURATION - Database migrations and introspection
// =============================================================================
//
// WHY: drizzle-kit needs this config to know where your schema is and how to
// connect to your database for migrations, pushing schema, and studio.
//
// COMMANDS:
//   - npx drizzle-kit push: Push schema changes directly to database
//   - npx drizzle-kit generate: Generate migration SQL files
//   - npx drizzle-kit migrate: Run pending migrations
//   - npx drizzle-kit studio: Open Drizzle Studio GUI
//
// PUSH VS MIGRATE:
//   - push: Great for development, applies changes directly
//   - migrate: Better for production, creates versioned migration files
// =============================================================================

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    // Migrations use the DIRECT (unpooled) connection. The app runtime uses the
    // pooled DATABASE_URL; drizzle-kit needs the unpooled string instead.
    url: process.env.DATABASE_URL_UNPOOLED!,
  },
});
