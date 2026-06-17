import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { createAdminClient } from '../../../../../lib/supabase/admin';
import { createClient } from '../../../../../lib/supabase/server';

async function verifyAuth() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');
  return user;
}

export async function GET() {
  try {
    await verifyAuth();
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('key, value');

    if (error) throw error;

    // Return as flat key-value object
    const settings = {};
    (data || []).forEach(item => {
      settings[item.key] = item.value;
    });

    return NextResponse.json(settings);
  } catch (err) {
    if (err.message === 'Unauthorized') {
      return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    }
    console.error('Error fetching admin settings:', err);
    return NextResponse.json(
      { message: 'An internal error occurred.' },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    await verifyAuth();
    const body = await req.json();
    const supabase = createAdminClient();

    // Upsert all key-value pairs from the body
    const upserts = Object.entries(body).map(([key, value]) => ({
      key,
      value: String(value),
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabase
      .from('site_settings')
      .upsert(upserts, { onConflict: 'key' });

    if (error) throw error;

    return NextResponse.json({ success: true, updated: upserts.length });
  } catch (err) {
    if (err.message === 'Unauthorized') {
      return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    }
    console.error('Error updating admin settings:', err);
    return NextResponse.json(
      { message: 'An internal error occurred.' },
      { status: 500 }
    );
  }
}
