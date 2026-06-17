import { NextResponse } from 'next/server';
import { createAdminClient } from '../../../../lib/supabase/admin.js';

export const dynamic = 'force-dynamic';

// TEMPORARY setup route — DELETE THIS FILE after first-time setup
export async function GET(req) {
  const token = req.nextUrl.searchParams.get('token');
  
  // Very simple security token check
  if (token !== 'cmo-setup-2024') {
    return NextResponse.json({ error: 'Invalid token' }, { status: 403 });
  }

  const supabase = createAdminClient();

  // List existing users
  const { data: { users }, error: listErr } = await supabase.auth.admin.listUsers();
  if (listErr) {
    return NextResponse.json({ error: listErr.message }, { status: 500 });
  }

  if (users && users.length > 0) {
    return NextResponse.json({
      message: 'Users already exist.',
      users: users.map(u => ({ email: u.email, id: u.id, created_at: u.created_at }))
    });
  }

  // Create admin user
  const { data, error } = await supabase.auth.admin.createUser({
    email: 'admin@cmo-imports.com',
    password: 'CMOAdmin2024!',
    email_confirm: true,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    message: 'Admin user created successfully!',
    credentials: {
      email: 'admin@cmo-imports.com',
      password: 'CMOAdmin2024!',
    },
    user: { id: data.user.id, email: data.user.email }
  });
}
