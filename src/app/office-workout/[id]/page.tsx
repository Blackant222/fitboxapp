// src/app/office-workout/[id]/page.tsx
export default function OfficeWorkoutDetailPage({ params }: { params: { id: string } }) {
  return <div>Office Workout Detail Page for ID: {params.id}</div>;
}
