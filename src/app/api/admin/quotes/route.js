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
    const isExport = searchParams.get('export') === 'csv';

    const supabase = createAdminClient();
    const { data: quotes, error } = await supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (isExport) {
      let csvContent = 'Quote ID,Customer Name,Email,Phone,Company,Country,Delivery Location,Product,Quantity,Status,Created At\n';
      quotes.forEach(q => {
        const row = [
          q.id, q.customer_name, q.email, q.phone, q.company_name || '',
          q.country || '', q.delivery_location || '', q.product_name || '',
          q.quantity || '', q.status, q.created_at
        ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',');
        csvContent += row + '\n';
      });

      return new Response(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=cmo_quote_requests.csv',
        },
      });
    }

    return NextResponse.json(quotes);
  } catch (err) {
    if (err.message === 'Unauthorized') return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
    console.error('Error fetching admin quotes:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}
