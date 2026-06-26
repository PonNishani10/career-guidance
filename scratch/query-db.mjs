import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

// Load .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
const envContent = fs.readFileSync(envPath, "utf8");
const env = {};
envContent.split("\n").forEach((line) => {
  const parts = line.split("=");
  if (parts.length >= 2) {
    env[parts[0].trim()] = parts.slice(1).join("=").trim();
  }
});

const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function main() {
  console.log("Fetching courses from Supabase...");
  const { data, error } = await supabase.from("courses").select("*");
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Number of courses in Supabase:", data?.length);
    if (data && data.length > 0) {
      console.log("Sample course columns:", Object.keys(data[0]));
      console.log("Sample course data:", JSON.stringify(data[0], null, 2));
    } else {
      console.log("No courses found in database.");
    }
  }
}

main();
