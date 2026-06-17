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
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    const supabase = createAdminClient();
    let query = supabase.from('products').select('*').order('created_at', { ascending: false });
    if (type) query = query.eq('type', type);

    const { data, error } = await query;
    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    if (err.message === 'Unauthorized') {
      return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    }
    console.error('Error fetching admin products:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await verifyAuth();
    const body = await req.json();
    const { name, type, category, short_desc, full_desc, price_ngn, price_usd, price_usd_max, price_unit, min_order, badge_label, specs, images, status } = body;

    if (!name || !type || !category || !short_desc || !price_ngn || !price_usd || !price_unit) {
      return NextResponse.json({ message: 'Missing required product parameters.' }, { status: 400 });
    }

    // Generate slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('products')
      .insert({
        name, type, category, slug,
        short_desc,
        full_desc: full_desc || '',
        price_ngn: Number(price_ngn),
        price_usd: Number(price_usd),
        price_usd_max: price_usd_max ? Number(price_usd_max) : null,
        price_unit,
        min_order: min_order || '',
        badge_label: badge_label || '',
        specs: specs || [],
        images: images || [],
        status: status || 'published',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    if (err.message === 'Unauthorized') {
      return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    }
    console.error('Error adding admin product:', err);
    return NextResponse.json({ message: 'An internal error occurred while adding the product.' }, { status: 500 });
  }
}
