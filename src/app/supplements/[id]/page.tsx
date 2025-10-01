// src/app/supplements/[id]/page.tsx
export default function SupplementDetailPage({ params }: { params: { id: string } }) {
  return <div>Supplement Detail Page for ID: {params.id}</div>;
}
