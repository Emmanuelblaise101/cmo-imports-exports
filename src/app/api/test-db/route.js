import { createAdminClient } from '../../../lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const supabase = createAdminClient();
    const { data: products } = await supabase.from('products').select('id, name, slug, type, status');
    
    let text = "PRODUCTS IN DATABASE:\n";
    if (products) {
      products.forEach(p => {
        text += `- [${p.type}] Name: "${p.name}" | Slug: "${p.slug}" | Status: "${p.status}"\n`;
      });
    } else {
      text += "No products found.\n";
    }

    return new Response(text, {
      headers: { 'Content-Type': 'text/plain' }
    });
  } catch (err) {
    return new Response(err.message, { status: 500, headers: { 'Content-Type': 'text/plain' } });
  }
}
