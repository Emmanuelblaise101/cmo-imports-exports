import { NextResponse } from 'next/server';
import { createAdminClient } from '../../../lib/supabase/admin';

export async function GET() {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('key, value');

    if (error) throw error;

    const settings = {};
    if (data) {
      data.forEach(item => {
        settings[item.key] = item.value;
      });
    }

    return NextResponse.json(settings);
  } catch (err) {
    console.error('Error fetching settings:', err);
    return NextResponse.json(
      { message: 'An internal error occurred while fetching settings.' },
      { status: 500 }
    );
  }
}
