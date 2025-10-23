import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BedManagement } from './_components/bed-management';

export default function BedsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление коечным фондом</CardTitle>
        <CardDescription>
          Обзор и управление отделениями, палатами и койками.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <BedManagement />
      </CardContent>
    </Card>
  );
}
