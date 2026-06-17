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

export async function GET(req) {
  try {
    await verifyAuth();
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error fetching board members:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await verifyAuth();
    const body = await req.json();
    const { full_name, role_title, bio, initials, photo_url, sort_order } = body;

    if (!full_name || !role_title) {
      return NextResponse.json({ message: 'Missing required parameters: full_name and role_title are required.' }, { status: 400 });
    }

    const autoInitials = initials || full_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('team_members')
      .insert({
        full_name,
        role_title,
        bio: bio || '',
        initials: autoInitials,
        photo_url: photo_url || '',
        sort_order: sort_order || 0,
        is_active: true,
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error adding board member:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}
