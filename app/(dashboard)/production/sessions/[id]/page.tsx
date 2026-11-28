import { redirect } from 'next/navigation';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function SessionDetailRedirectPage({ params }: Props) {
  const { id } = await params;
  redirect(`/production/daily-readings/${id}`);
}
