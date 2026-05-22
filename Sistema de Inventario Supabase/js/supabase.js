import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL  = 'https://jdbkrgdgjbezcvizosts.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkYmtyZ2RnamJlemN2aXpvc3RzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNjQ5NzUsImV4cCI6MjA5Mzg0MDk3NX0.Lo4T1f4QDePVmR0k0HckuGFQy7Ng4lZo0ZJYGpC9Rs0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);
