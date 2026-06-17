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
    const { data, error } = await supabase.from('quote_requests').select('*').eq('id', params.id).single();
    if (error || !data) return NextResponse.json({ message: 'Quote not found.' }, { status: 404 });
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await verifyAuth();
    const { status } = await req.json();
    if (!status) return NextResponse.json({ message: 'Missing status parameter.' }, { status: 400 });

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('quote_requests')
      .update({ status })
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error updating quote status:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await verifyAuth();
    const supabase = createAdminClient();
    const { error } = await supabase.from('quote_requests').delete().eq('id', params.id);
    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Quote deleted successfully.' });
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error deleting quote:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}
