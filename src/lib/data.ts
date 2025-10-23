import type { Patient, Department, Referral } from '@/lib/types';
import { add } from 'date-fns';

export const patients: Patient[] = [
  { id: 'p001', name: 'Александр Иванов', dob: '1985-05-20', maskedName: 'А...в И...в', categories: ['ОСМС'] },
  { id: 'p002', name: 'Екатерина Смирнова', dob: '1992-11-12', maskedName: 'Е...а С...а', categories: ['Платный'] },
  { id: 'p003', name: 'Дмитрий Кузнецов', dob: '1978-02-01', maskedName: 'Д...й К...в', categories: ['Контингент', 'ОСМС'] },
  { id: 'p004', name: 'Ольга Попова', dob: '2001-07-30', maskedName: 'О...а П...а', categories: ['ОСМС'] },
  { id: 'p005', name: 'Андрей Васильев', dob: '1965-09-15', maskedName: 'А...й В...в', categories: ['Платный'] },
];

export const departments: Department[] = [
  {
    id: 'dept-cardio',
    name: 'Кардиология',
    wards: [
      {
        id: 'ward-c1',
        name: 'Палата 101',
        gender: 'male',
        beds: [
          { id: 'bed-c1-1', number: '1', status: 'occupied', patientId: 'p001' },
          { id: 'bed-c1-2', number: '2', status: 'ready' },
          { id: 'bed-c1-3', number: '3', status: 'repair' },
        ],
      },
      {
        id: 'ward-c2',
        name: 'Палата 102',
        gender: 'female',
        beds: [
          { id: 'bed-c2-1', number: '1', status: 'occupied', patientId: 'p002' },
          { id: 'bed-c2-2', number: '2', status: 'ready' },
        ],
      },
    ],
  },
  {
    id: 'dept-neuro',
    name: 'Неврология',
    wards: [
      {
        id: 'ward-n1',
        name: 'Палата 201',
        gender: 'mixed',
        beds: [
          { id: 'bed-n1-1', number: '1', status: 'ready' },
          { id: 'bed-n1-2', number: '2', status: 'ready' },
          { id: 'bed-n1-3', number: '3', status: 'occupied', patientId: 'p003' },
          { id: 'bed-n1-4', number: '4', status: 'ready' },
        ],
      },
    ],
  },
];


export const referrals: Referral[] = [
  {
    id: 'r001',
    patientId: 'p001',
    diagnosis: 'I21.3',
    priority: 'high',
    desiredDate: new Date(),
    status: 'admitted',
    consultingRoom: '101',
    admissionTime: '09:00',
  },
  {
    id: 'r002',
    patientId: 'p002',
    diagnosis: 'G43.1',
    priority: 'medium',
    desiredDate: new Date(),
    status: 'pending-admission',
    consultingRoom: '102',
    admissionTime: '09:15',
  },
  {
    id: 'r003',
    patientId: 'p003',
    diagnosis: 'K80.2',
    priority: 'high',
    desiredDate: add(new Date(), { days: 1 }),
    status: 'pending-admission',
    consultingRoom: '103',
    admissionTime: '09:30',
  },
  {
    id: 'r004',
    patientId: 'p004',
    diagnosis: 'J45.9',
    priority: 'medium',
    desiredDate: add(new Date(), { days: 1 }),
    status: 'pending-admission',
    consultingRoom: '104',
    admissionTime: '09:45',
  },
  {
    id: 'r005',
    patientId: 'p005',
    diagnosis: 'E11',
    priority: 'low',
    desiredDate: add(new Date(), { days: 2 }),
    status: 'waitlisted',
  },
];

export const analyticsData = {
  kpis: {
    bedOccupancy: 68,
    avgStay: 5.2,
    admissionsToday: 12,
    dischargesToday: 8,
  },
  admissionsByDept: [
    { department: 'Кардиология', admissions: 45 },
    { department: 'Неврология', admissions: 32 },
    { department: 'Хирургия', admissions: 58 },
    { department: 'Терапия', admissions: 62 },
    { department: 'Педиатрия', admissions: 25 },
  ],
  admissionsOverTime: Array.from({ length: 30 }, (_, i) => {
    const date = add(new Date(), { days: i - 29 });
    return {
      date: date.toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' }),
      admissions: Math.floor(Math.random() * 15) + 5,
    };
  }),
};
