// src/app/challenges/[id]/share/page.tsx
export default function ShareChallengePage({ params }: { params: { id: string } }) {
  return <div>Share Challenge Page for ID: {params.id}</div>;
}
