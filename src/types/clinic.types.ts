import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

export interface ClinicDTO extends BaseDTO {
  code: string;
  name: string;
  timezone: string;
  phoneNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  province?: string | null;
  postalCode?: string | null;
  country?: string | null;
  isActive: boolean;
}

export interface CreateClinicDTO extends BaseCreateDTO {
  code: string;
  name: string;
  timezone: string;
  phoneNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  province?: string | null;
  postalCode?: string | null;
  country?: string | null;
  isActive?: boolean;
}

export interface UpdateClinicDTO extends BaseUpdateDTO {
  name?: string;
  timezone?: string;
  phoneNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  province?: string | null;
  postalCode?: string | null;
  country?: string | null;
  isActive?: boolean;
}
