
import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://jgrjgrpywtaeotuzqbsa.supabase.co"; // tu SUPABASE_URL
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpncmpncnB5d3RhZW90dXpxYnNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMTg4ODIsImV4cCI6MjA3OTg5NDg4Mn0.VN0U5ul6_LgyjS_oKzuMHrHfGF_i82NDXcM3y_gzX-g"; // tu SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseAnonKey);