export default function ProductCard({ product }: any) {
  return (
    <div>
      <img src={product.imageUrl} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.price}</p>
    </div>
  );
}
