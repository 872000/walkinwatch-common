//Version #1:
// import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

// //added new line

// export type WalkInStatus =
//   | 'WAITING'
//   | 'CALLED'
//   | 'IN_ROOM'
//   | 'COMPLETED'
//   | 'NO_SHOW'
//   | 'CANCELLED'
//   | 'REMOVED';

// export type WalkInPriority = 'STANDARD' | 'URGENT';

// export interface WalkInTicketDTO extends BaseDTO {
//   clinicId: string;
//   patientName: string;
//   reason: string;
//   status: WalkInStatus;
//   tokenNumber: number;
//   token: string;
//   priority: WalkInPriority;
//   issuedAt: Date;
//   slotId: string;
//   contactInfo?: string;
//   notes?: string;
//   calledAt?: Date;
//   completedAt?: Date;
//   inRoomAt?: Date | null;
//   cancelledAt?: Date | null;
// }


// export interface CreateWalkInDTO extends BaseCreateDTO {
//   // clinicId: string;
//   // patientName: string;
//   // reason: string;
//   // priority?: WalkInPriority;
//   // contactInfo?: string;
//   // notes?: string;

//   clinicId: string;
//   patientName: string;
//   reason: string;

//   /**
//    * Optional slot chosen by the client.
//    * If omitted, the backend will pick the next available slot.
//    */
//   slotId?: string;             // <- NEW
//   priority?: WalkInPriority;
//   contactInfo?: string;
//   notes?: string;
// }

// export interface UpdateWalkInDTO extends BaseUpdateDTO {
//   reason?: string;
//   priority?: WalkInPriority;
//   status?: WalkInStatus;
//   contactInfo?: string;
//   notes?: string;
//   calledAt?: Date;
//   completedAt?: Date;
//   /**
//    * Allow moving the walk-in to a different slot (e.g. reschedule).
//    * For now you may not use it, but it keeps the API flexible.
//    */
//   slotId?: string;             // <- NEW
// }


//Version #2:

import { BaseCreateDTO, BaseDTO, BaseUpdateDTO } from './base.types';

export type WalkInStatus =
  | 'WAITING'
  | 'CALLED'
  | 'IN_ROOM'
  | 'COMPLETED'
  | 'NO_SHOW'
  | 'CANCELLED'
  | 'REMOVED';

export type WalkInPriority = 'STANDARD' | 'URGENT';

export interface WalkInTicketDTO extends BaseDTO {
  clinicId: string;
  patientName: string;
  reason: string;
  status: WalkInStatus;
  tokenNumber: number;
  token: string;
  priority: WalkInPriority;
  issuedAt: Date;
  /**
   * Clinic time slot occupied by this ticket. Plain walk-ins may not
   * occupy a booked slot, so the backend stores and returns null.
   */
  slotId: string | null;

  /** NEW — needed for Appointment->Queue flow */
  sourceType?: 'WALK_IN' | 'APPOINTMENT';
  appointmentId?: string;

  contactInfo?: string;
  notes?: string;
  calledAt?: Date;
  completedAt?: Date;
  inRoomAt?: Date | null;
  cancelledAt?: Date | null;

  // PMP-95 notification flags
  notifiedNearFront?: boolean;
  notifiedReady?: boolean;
}

export interface CreateWalkInDTO extends BaseCreateDTO {
  clinicId: string;
  patientName: string;
  reason: string;

  /**
   * Optional slot chosen by the client.
   * If omitted, backend assigns the next available slot.
   */
  slotId?: string;
  priority?: WalkInPriority;
  contactInfo?: string;
  notes?: string;

  /** NEW — must match what backend is sending */
  sourceType?: 'WALK_IN' | 'APPOINTMENT';
  appointmentId?: string;
}

export interface UpdateWalkInDTO extends BaseUpdateDTO {
  reason?: string;
  priority?: WalkInPriority;
  status?: WalkInStatus;
  contactInfo?: string;
  notes?: string;
  calledAt?: Date;
  completedAt?: Date;

  /** Allow rescheduling */
  slotId?: string;
}
