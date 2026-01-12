'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export default function ProductPage({ params }: any) {
  const { data } = useQuery({
    queryKey: ['product', params.id],
    queryFn: () => api.get(`/products/${params.id}`).then(r => r.data),
  });

  if (!data) return null;

  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.author}</p>
      <p>{data.price}</p>
    </div>
  );
}
