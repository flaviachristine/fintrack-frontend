import { useCategories } from "../hooks/useCategories";

export function CategoriesPage() {
  const { data, isLoading } = useCategories();

  if (isLoading) {
    return <p>Carregando...</p>
  }

  return (
    <div>
        {data?.map((category) =>  (
            <p key={category.id}>{category.name}</p>
        ))}
    </div>
  );
}