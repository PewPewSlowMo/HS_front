import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AdmissionsTable } from './_components/admissions-table';

export default function AdmissionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление поступлениями</CardTitle>
        <CardDescription>
          Просмотр и обработка пациентов, ожидающих госпитализации.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AdmissionsTable />
      </CardContent>
    </Card>
  );
}
