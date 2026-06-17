import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { createClient } from '../../../../lib/supabase/server';

export async function POST() {
  try {
    const supabase = createClient();
    await supabase.auth.signOut();
    return NextResponse.json({ success: true, message: 'Logged out successfully.' });
  } catch (err) {
    console.error('Logout error:', err);
    return NextResponse.json(
      { message: 'An internal error occurred during logout.' },
      { status: 500 }
    );
  }
}
