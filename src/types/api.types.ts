import type { AppointmentDTO } from './appointment.types';
import type { Serialized } from './serialization.types';
import type { WalkInTicketDTO } from './walkin.types';
import type { WaitTimeSnapshotDTO } from './waitTime.types';

export type AppointmentApiModel = Serialized<AppointmentDTO>;
export type WalkInApiModel = Serialized<WalkInTicketDTO>;
export type WaitTimeApiModel = Serialized<WaitTimeSnapshotDTO>;
