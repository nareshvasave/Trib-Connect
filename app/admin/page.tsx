import { redirect } from 'next/navigation';

export default function PublicAdminRedirectPage() {
  redirect('/secure-admin-panel');
}
