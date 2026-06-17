import React from 'react';
import AdminBoardMemberForm from '../../../../components/AdminBoardMemberForm';

export const metadata = {
  title: 'Add Board Member | Owner Admin',
};

export default function NewBoardMemberPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-primary">Add New Board Member</h2>
        <p className="text-xs text-slate-500 mt-0.5">Define a new member of the Board of Management</p>
      </div>
      <AdminBoardMemberForm />
    </div>
  );
}
