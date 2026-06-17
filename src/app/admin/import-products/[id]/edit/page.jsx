import React from 'react';
import { notFound } from 'next/navigation';
import { createAdminClient } from '../../../../../../lib/supabase/admin';
import AdminProductForm from '../../../../../components/AdminProductForm';

export const metadata = {
  title: 'Edit Import Product | Owner Admin',
};

export default async function EditImportProductPage({ params }) {
  const supabase = createAdminClient();
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!product) {
    notFound();
  }

  return <AdminProductForm initialData={product} type="import" />;
}
