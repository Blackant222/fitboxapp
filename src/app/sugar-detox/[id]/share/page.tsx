// src/app/sugar-detox/[id]/share/page.tsx
export default function ShareDetoxPage({ params }: { params: { id: string } }) {
  return <div>Share Detox Page for ID: {params.id}</div>;
}
