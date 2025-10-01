// src/app/sugar-detox/[id]/page.tsx
export default function DetoxPlanPage({ params }: { params: { id: string } }) {
  return <div>Detox Plan Page for ID: {params.id}</div>;
}
