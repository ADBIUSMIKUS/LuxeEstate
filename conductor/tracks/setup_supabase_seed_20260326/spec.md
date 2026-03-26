# Specification: setup_supabase_seed_20260326

## Overview
Connect the Next.js application to Supabase using the "App Framework" method, link the Supabase MCP for migration management, and seed the database with at least 30 properties based on the design baseline.

## Functional Requirements
- **Supabase Integration**: Establish connection via `.env.local` and link Supabase MCP for migrations.
- **Database Schema**: Define a `properties` table with:
    - Core: `id`, `title`, `description`, `price`, `status`, `type`.
    - Features: `beds`, `baths`, `area_m2`, `garage`.
    - Amenities: `amenities` (JSON object with categories).
    - Location: `latitude`, `longitude`, `address`.
    - Media: `images` (Array of text, at least 5 per property).
    - Navigation: `slug` (Unique).
- **Seed Data**: Generate and insert 30+ realistic property records with realistic locations and amenities.
- **Type Safety**: Automatically generate TypeScript types for the project.

## Acceptance Criteria
- Connection successful using existing `.env.local`.
- Schema migration successfully applied.
- 30 properties seeded with all required fields.
- TypeScript types available in the project.
