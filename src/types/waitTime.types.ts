import { BaseDTO, BaseUpdateDTO } from './base.types';

export interface WaitTimeSnapshotDTO extends BaseDTO {
  clinicId: string;
  averageMinutes: number;
  updatedBy: string;
}

export interface UpdateWaitTimeDTO extends BaseUpdateDTO {
  averageMinutes: number;
}
