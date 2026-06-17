import React from 'react';
import AdminProductForm from '../../../../components/AdminProductForm';

export const metadata = {
  title: 'Add Import Product | Owner Admin',
};

export default function NewImportProductPage() {
  return <AdminProductForm type="import" />;
}
