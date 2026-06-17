import React from 'react';
import AdminProductForm from '../../../../components/AdminProductForm';

export const metadata = {
  title: 'Add Export Crop | Owner Admin',
};

export default function NewExportProductPage() {
  return <AdminProductForm type="export" />;
}
