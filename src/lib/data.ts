import type { Patient, Bed, Referral } from '@/lib/types';
import { add } from 'date-fns';

export const patients: Patient[] = [
  { id: 'p001', name: 'Александр Иванов', dob: '1985-05-20', maskedName: 'А...в И...в' },
  { id: 'p002', name: 'Екатерина Смирнова', dob: '1992-11-12', maskedName: 'Е...а С...а' },
  { id: 'p003', name: 'Дмитрий Кузнецов', dob: '1978-02-01', maskedName: 'Д...й К...в' },
  { id: 'p004', name: 'Ольга Попова', dob: '2001-07-30', maskedName: 'О...а П...а' },
  { id: 'p005', name: 'Андрей Васильев', dob: '1965-09-15', maskedName: 'А...й В...в' },
];

export const beds: Bed[] = Array.from({ length: 24 }, (_, i) => {
  const department = i < 8 ? 'Кардиология' : i < 16 ? 'Неврология' : 'Хирургия';
  const floor = i < 8 ? 1 : i < 16 ? 2 : 3;
  const statuses: Bed['status'][] = ['ready', 'occupied', 'reserved', 'repair'];
  const status = statuses[i % 4];
  return {
    id: `B${101 + i}`,
    department,
    floor,
    status,
    patientId: status === 'occupied' ? `p00${(i % 5) + 1}` : undefined,
  };
});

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
