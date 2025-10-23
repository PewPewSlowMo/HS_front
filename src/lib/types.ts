export type PatientCategory = 'Платный' | 'ОСМС' | 'Контингент';

export type Patient = {
  id: string;
  name: string;
  dob: string;
  maskedName: string;
  categories: PatientCategory[];
};

export type Bed = {
  id: string;
  number: string;
  status: 'ready' | 'occupied' | 'repair';
  patientId?: string;
};

export type Ward = {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'mixed';
  beds: Bed[];
};

export type Department = {
  id: string;
  name: string;
  wards: Ward[];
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
