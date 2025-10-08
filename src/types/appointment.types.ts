import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

export type AppointmentStatus =
  | 'SCHEDULED'
  | 'CHECKED_IN'
  | 'IN_SESSION'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'NO_SHOW';

export interface AppointmentDTO extends BaseDTO {
  id: string;
  clinicId: string;
  createdBy: string;
  patientName: string;
  provider: string;
  reason: string;
  startTime: Date;
  durationMinutes: number;
  status: AppointmentStatus;
  contactInfo?: string;
  notes?: string;
  waitTime?: number;
  checkInTime?: Date;
  serviceStartTime?: Date;
}

export interface CreateAppointmentDTO extends BaseCreateDTO {
  clinicId: string;
  patientName: string;
  provider: string;
  reason: string;
  startTime: Date;
  durationMinutes?: number;
  contactInfo?: string;
  notes?: string;
}

export interface UpdateAppointmentDTO extends BaseUpdateDTO {
  patientName?: string;
  provider?: string;
  reason?: string;
  startTime?: string;
  durationMinutes?: number;
  status?: AppointmentStatus;
  contactInfo?: string;
  notes?: string;
  waitTime?: number;
  checkInTime?: Date;
  serviceStartTime?: Date;
}
