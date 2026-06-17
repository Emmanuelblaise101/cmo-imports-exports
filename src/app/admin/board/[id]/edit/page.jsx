import React from 'react';
import { notFound } from 'next/navigation';
import { createAdminClient } from '../../../../../../lib/supabase/admin';
import AdminBoardMemberForm from '../../../../../components/AdminBoardMemberForm';

export const metadata = {
  title: 'Edit Board Member | Owner Admin',
};

export default async function EditBoardMemberPage({ params }) {
  const supabase = createAdminClient();
  const { data: member } = await supabase
    .from('team_members')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!member) {
    notFound();
  }

  // Map Supabase columns to the form's expected field names
  const formData = {
    id: member.id,
    name: member.full_name,
    full_name: member.full_name,
    role: member.role_title,
    role_title: member.role_title,
    bio: member.bio,
    image: member.photo_url || '',
    photo_url: member.photo_url || '',
    initials: member.initials,
    sort_order: member.sort_order,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-primary">Edit Board Member Details</h2>
        <p className="text-xs text-slate-500 mt-0.5">Modify position, biography, or photo of {member.full_name}</p>
      </div>
      <AdminBoardMemberForm initialData={formData} />
    </div>
  );
}
