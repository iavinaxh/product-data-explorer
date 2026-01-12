'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import ProductGrid from '@/components/ProductGrid';

export default function CategoryPage({ params }: any) {
  const { data, isLoading } = useQuery({
    queryKey: ['products', params.slug],
    queryFn: () =>
      api.get(`/products?category=${params.slug}`).then(r => r.data),
  });

  if (isLoading) return <div>Loading...</div>;
  return <ProductGrid products={data} />;
}
