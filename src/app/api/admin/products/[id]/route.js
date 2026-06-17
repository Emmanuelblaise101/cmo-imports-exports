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
    const { data, error } = await supabase.from('products').select('*').eq('id', params.id).single();
    if (error || !data) return NextResponse.json({ message: 'Product not found.' }, { status: 404 });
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
    if (body.price_ngn) body.price_ngn = Number(body.price_ngn);
    if (body.price_usd) body.price_usd = Number(body.price_usd);
    if (body.price_usd_max) body.price_usd_max = Number(body.price_usd_max);
    if (body.name) {
      body.slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('products')
      .update(body)
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error updating product:', err);
    return NextResponse.json({ message: 'An internal error occurred while updating the product.' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await verifyAuth();
    const supabase = createAdminClient();
    const { error } = await supabase.from('products').delete().eq('id', params.id);
    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Product deleted successfully.' });
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error deleting product:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}
