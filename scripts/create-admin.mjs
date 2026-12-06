#!/usr/bin/env node
import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import path from "path";

const [usernameArg, emailArg, passwordArg, nameArg] = process.argv.slice(2);

if (!usernameArg || !emailArg || !passwordArg) {
  console.error("Usage: node scripts/create-admin.mjs <username> <email> <password> [fullName]");
  process.exit(1);
}

const username = usernameArg.trim().toLowerCase();
const email = emailArg.trim().toLowerCase();
const name = (nameArg || "Platform Admin").trim();

const db = new Database(path.join(process.cwd(), "data", "javapath.db"));
const hash = bcrypt.hashSync(passwordArg, 10);
const id = crypto.randomUUID();

db.prepare(
  `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme)
   VALUES (?, ?, ?, ?, ?, 'ADMIN', 'ACTIVE', 'GUIDED', 'light')`
).run(id, name, username, email, hash);

console.log(`Admin account created successfully: ${username} (${email})`);
