import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

export type WalkInStatus = 'WAITING' | 'CALLED' | 'COMPLETED' | 'NO_SHOW';
export type WalkInPriority = 'STANDARD' | 'URGENT';

export interface WalkInTicketDTO extends BaseDTO {
  id: string;
  clinicId: string;
  issuedBy: string;
  patientName: string;
  reason: string;
  priority: WalkInPriority;
  status: WalkInStatus;
  token: string;
  tokenNumber: number;
  contactInfo?: string;
  notes?: string;
  issuedAt: Date;
  calledAt?: Date;
  completedAt?: Date;
}

export interface CreateWalkInDTO extends BaseCreateDTO {
  clinicId: string;
  patientName: string;
  reason: string;
  priority?: WalkInPriority;
  contactInfo?: string;
  notes?: string;
}

export interface UpdateWalkInDTO extends BaseUpdateDTO {
  reason?: string;
  priority?: WalkInPriority;
  status?: WalkInStatus;
  contactInfo?: string;
  notes?: string;
  calledAt?: Date;
  completedAt?: Date;
}
