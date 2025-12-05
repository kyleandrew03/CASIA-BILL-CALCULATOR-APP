// js/supabase.js
const supabaseUrl = "https://zedhhlfvaubeaamfxbml.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplZGhobGZ2YXViZWFhbWZ4Ym1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2ODAyOTEsImV4cCI6MjA4MDI1NjI5MX0.EPO5tO86TqTbsmWHnadHK8_96fbDpvsnKeXEawg2_I0"; // keep as anon public
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);
