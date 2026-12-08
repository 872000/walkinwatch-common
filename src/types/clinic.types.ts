import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

export interface ClinicLocation {
  latitude: number;
  longitude: number;
}

export interface ClinicAvailabilitySlot {
  date: string;
  time: string;
  isAvailable: boolean;
}

export interface ClinicMetadata {
  location?: ClinicLocation | null;
  waitTimeMinutes?: number | null;
  rating?: number | null;
  numberOfRatings?: number | null;
  imageUrl?: string | null;
  services?: string[] | null;
  isOpen?: boolean | null;
  availableTimeSlots?: ClinicAvailabilitySlot[] | null;
  bookingHorizonDays?: number | null;
}

/**
 * One clinic entry in the realtime clinics_update websocket payload.
 * Mirrors the backend's ClinicListingPayload (socketServer.ts) exactly;
 * the web client's ClinicWebsocketClient consumes this shape.
 */
export interface ClinicRealtimeListing {
  id: string;
  name: string;
  waitTime: string;
  distance: string;
  timezone: string;
  coordinate: ClinicLocation;
  rating: number;
  numberOfRatings: number;
  imageURL: string | null;
  address: string;
  isOpen: boolean;
  services: string[];
  phoneNumber: string;
  availableTimeSlots: ClinicAvailabilitySlot[];
  bookingHorizonDays: number | null;
}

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
  metadata?: ClinicMetadata | null;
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
  metadata?: ClinicMetadata | null;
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
  metadata?: ClinicMetadata | null;
}
