// src/app/scanner/[id]/page.tsx
export default function ScanDetailPage({ params }: { params: { id: string } }) {
  return <div>Scan Detail Page for ID: {params.id}</div>;
}
