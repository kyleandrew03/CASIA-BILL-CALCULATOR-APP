// js/supabase.js

// Your Supabase project URL and anon key
const SUPABASE_URL = "https://zedhhlfvaubeaamfxbml.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplZGhobGZ2YXViZWFhbWZ4Ym1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2ODAyOTEsImV4cCI6MjA4MDI1NjI5MX0.EPO5tO86TqTbsmWHnadHK8_96fbDpvsnKeXEawg2_I0";

// Create Supabase client
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
