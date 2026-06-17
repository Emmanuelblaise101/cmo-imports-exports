import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { createAdminClient } from '../../../../../../lib/supabase/admin';
import { createClient } from '../../../../../../lib/supabase/server';

async function verifyAuth() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');
  return user;
}

export async function GET(req, { params }) {
  try {
    await verifyAuth();
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('team_members').select('*').eq('id', params.id).single();
    if (error || !data) return NextResponse.json({ message: 'Board member not found.' }, { status: 404 });
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await verifyAuth();
    const body = await req.json();
    if (body.full_name && !body.initials) {
      body.initials = body.full_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('team_members')
      .update(body)
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error updating board member:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await verifyAuth();
    const supabase = createAdminClient();
    const { error } = await supabase.from('team_members').delete().eq('id', params.id);
    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Board member deleted successfully.' });
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error deleting board member:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}
