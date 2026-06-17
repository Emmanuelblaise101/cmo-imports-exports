import { NextResponse } from 'next/server';
import { createAdminClient } from '../../../../lib/supabase/admin';

export async function POST(req) {
  try {
    const body = await req.json();
    const { client_info, items, step_data, type } = body;

    if (!client_info) {
      return NextResponse.json({ message: 'Missing required request parameters.' }, { status: 400 });
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from('quote_requests')
      .insert({
        type: type || 'general',
        customer_name: client_info.name || '',
        company_name: client_info.company || '',
        email: client_info.email || '',
        phone: client_info.phone || '',
        country: client_info.country || '',
        delivery_location: client_info.location || '',
        quantity: client_info.quantity || '',
        incoterm: client_info.incoterm || '',
        notes: client_info.notes || '',
        product_name: items && items.length > 0 ? items.map(i => i.product_name).join(', ') : (step_data?.product_name || ''),
        products_json: items ? items : (step_data ? [step_data] : null),
        status: 'new',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    console.error('Error adding quote:', err);
    return NextResponse.json({ message: 'An internal error occurred while processing the request.' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Method not allowed.' }, { status: 405 });
}
