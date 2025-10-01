// src/app/challenges/[id]/page.tsx
export default function ChallengeDetailPage({ params }: { params: { id: string } }) {
  return <div>Challenge Detail Page for ID: {params.id}</div>;
}
