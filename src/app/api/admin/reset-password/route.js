import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

// TEMPORARY — delete this file after first login
export async function GET(req) {
  const token = req.nextUrl.searchParams.get('token');
  if (token !== 'cmo-reset-2024') {
    return NextResponse.json({ error: 'Invalid token' }, { status: 403 });
  }

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json({ error: 'Missing env vars', url: !!supabaseUrl, key: !!serviceKey }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
      global: {
        fetch: (url, options) => fetch(url, { ...options, cache: 'no-store' }),
      },
    });

    // List current auth users
    const { data: listData, error: listErr } = await supabase.auth.admin.listUsers();
    if (listErr) {
      return NextResponse.json({ step: 'listUsers', error: listErr.message, status: listErr.status }, { status: 500 });
    }

    const users = listData?.users || [];

    if (users.length === 0) {
      const { data, error } = await supabase.auth.admin.createUser({
        email: 'admin@cmoimports.com',
        password: 'CMOAdmin2024!',
        email_confirm: true,
      });
      if (error) return NextResponse.json({ step: 'createUser', error: error.message }, { status: 500 });
      return NextResponse.json({ action: 'created', email: 'admin@cmoimports.com', password: 'CMOAdmin2024!', user_id: data.user.id });
    }

    const existingUser = users[0];
    const { error: updateErr } = await supabase.auth.admin.updateUserById(existingUser.id, {
      password: 'CMOAdmin2024!',
      email_confirm: true,
    });
    if (updateErr) return NextResponse.json({ step: 'updateUser', error: updateErr.message }, { status: 500 });

    return NextResponse.json({
      action: 'password_reset',
      email: existingUser.email,
      new_password: 'CMOAdmin2024!',
      user_id: existingUser.id,
    });
  } catch (err) {
    return NextResponse.json({ step: 'catch', error: err.message, stack: err.stack?.slice(0, 300) }, { status: 500 });
  }
}
