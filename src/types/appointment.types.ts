import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

export type AppointmentStatus =
  | 'SCHEDULED'
  | 'CHECKED_IN'
  | 'IN_SESSION'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'NO_SHOW';

export interface AppointmentDTO extends BaseDTO {
  clinicId: string;
  createdBy: string;
  patientId?: string | null;
  startTime: Date;
  durationMinutes: number;
  status: AppointmentStatus;
  waitTime?: number;
  providerId?: string | null;
  reasonCode?: string | null;
  notes?: string | null;
  contactInfo?: string | null;
  checkInTime?: Date | null;
  serviceStartTime?: Date | null;
  patientName?: string;
  providerName?: string | null;
}

export interface CreateAppointmentDTO extends BaseCreateDTO {
  clinicId: string;
  startTime: string;
  patientId?: string;
  providerId?: string | null;
  reasonCode?: string | null;
  notes?: string | null;
  durationMinutes?: number;
  contactInfo?: string | null;
}

export interface UpdateAppointmentDTO extends BaseUpdateDTO {
  clinicId?: string;
  startTime?: string;
  durationMinutes?: number;
  status?: AppointmentStatus;
  patientId?: string | null;
  providerId?: string | null;
  reasonCode?: string | null;
  notes?: string | null;
  contactInfo?: string | null;
  waitTime?: number;
  checkInTime?: Date | null;
  serviceStartTime?: Date | null;
  patientName?: string;
  providerName?: string | null;
}
