import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { createClient } from '../../../../lib/supabase/server';

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return NextResponse.json(
        { message: 'Invalid email or password credentials.' },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true, message: 'Login successful.', user: data.user });
  } catch (err) {
    console.error('Login API error:', err);
    return NextResponse.json(
      { message: 'An internal error occurred during login.' },
      { status: 500 }
    );
  }
}
