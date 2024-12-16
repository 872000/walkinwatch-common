import { BaseDTO } from './base.types';

export type AppointmentStatus = 'SCHEDULED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';

export interface AppointmentDTO extends BaseDTO {
  id: string;
  clinicId: string;
  userId: string;
  date: Date;
  timeSlot: string;
  status: AppointmentStatus;
  waitTime?: number;
  checkInTime?: Date;
  serviceStartTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAppointmentDTO {
  clinicId: string;
  date: Date;
  timeSlot: string;
}

export interface UpdateAppointmentDTO {
  date?: Date;
  timeSlot?: string;
  status?: AppointmentStatus;
}