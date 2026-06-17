import { NextResponse } from 'next/server';
import { createAdminClient } from '../../../../lib/supabase/admin';

export async function POST(req) {
  try {
    const body = await req.json();
    const { full_name, email, phone, service_category, message } = body;

    if (!full_name || !email || !message) {
      return NextResponse.json({ message: 'Missing required fields: name, email, and message.' }, { status: 400 });
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('contact_submissions')
      .insert({ full_name, email, phone: phone || '', service_category: service_category || 'general', message, status: 'unread' })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    console.error('Error submitting contact form:', err);
    return NextResponse.json({ message: 'An internal error occurred.' }, { status: 500 });
  }
}
