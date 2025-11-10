import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    const supabaseUrl = 'https://gsqaolwqcwatcnajkmzb.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzcWFvbHdxY3dhdGNuYWprbXpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzNDUwMjUsImV4cCI6MjA2ODkyMTAyNX0.-IKjyZesqq5mCr-cmcmunG5GhU5iPMCyQn3iSKv4-eo';
    
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  signIn(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  getSession() {
    return this.supabase.auth.getSession();
  }

  signOut() {
    return this.supabase.auth.signOut();
  }
}
