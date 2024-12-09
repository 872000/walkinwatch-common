export interface BaseDTO {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BaseCreateDTO {
  // Base fields for creation DTOs
  // Usually empty as creation-specific fields are defined in specific DTOs
}

export interface BaseUpdateDTO {
  // Base fields for update DTOs
  updatedAt?: Date;
}