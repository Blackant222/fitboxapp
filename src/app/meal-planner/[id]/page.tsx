// src/app/meal-planner/[id]/page.tsx
export default function RecipePage({ params }: { params: { id: string } }) {
  return <div>Recipe Page for ID: {params.id}</div>;
}
