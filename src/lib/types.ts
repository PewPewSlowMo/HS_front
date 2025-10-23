export type Patient = {
  id: string;
  name: string;
  dob: string;
  maskedName: string;
};

export type Bed = {
  id: string;
  department: string;
  floor: number;
  status: 'ready' | 'occupied' | 'reserved' | 'repair';
  patientId?: string;
};

export type Referral = {
  id: string;
  patientId: string;
  diagnosis: string;
  priority: 'high' | 'medium' | 'low';
  desiredDate: Date;
  status: 'pending-admission' | 'admitted' | 'waitlisted' | 'discharged';
  consultingRoom?: string;
  admissionTime?: string;
};
