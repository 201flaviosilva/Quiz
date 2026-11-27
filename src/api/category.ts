import type { Category } from "@/types";
import { apiClient } from "./client";

export function getCategories() {
  return apiClient<Category[]>("/categories");
}

export function getCategory(id: string) {
  return apiClient<Category>(`/categories/${id}`);
}
