'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['navigation'],
    queryFn: () => api.get('/navigation').then(r => r.data),
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {data.map((nav: any) => (
        <div key={nav.id}>{nav.title}</div>
      ))}
    </div>
  );
}
