import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wiynjugeyysmsijdpzne.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndpeW5qdWdleXlzbXNpamRwem5lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4MDEzOTgsImV4cCI6MjA3NzM3NzM5OH0.hGabYKTrP3ed4HnbBzOY6AgUD-1Ib0OxGiamndz5FlY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
