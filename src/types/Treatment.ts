export interface TreatmentCategoryItem {
  id: number;
  name: string;
  description: string;
}

export interface TreatmentCategoryResponse {
  data: TreatmentCategoryItem[];
}

export interface TreatmentResponse {
  id: number;
  name: string;
  description: string;
  categoryName: string;
  price: number;
  duration: number;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  categoryId: number;
}