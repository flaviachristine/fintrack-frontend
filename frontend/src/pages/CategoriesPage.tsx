import { LoaderIcon } from "lucide-react";
import { useCategories } from "../hooks/useCategories";

export function CategoriesPage() {
  const { data, isLoading } = useCategories();

  if (isLoading) {
    return <span className="items-center align-middle"><p>Carregando...</p><LoaderIcon/></span>
  }

  return (
    <div>
        {data?.map((category) =>  (
            <p key={category.id}>{category.name}</p>
        ))}
    </div>
  );
}