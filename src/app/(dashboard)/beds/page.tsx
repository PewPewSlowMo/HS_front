import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BedGrid } from './_components/bed-grid';
import { beds } from '@/lib/data';

const floors = [...new Set(beds.map(bed => bed.floor))].sort((a,b) => a - b);


export default function BedsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление коечным фондом</CardTitle>
        <CardDescription>
          Обзор состояния коек по этажам и отделениям.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={floors[0].toString()}>
          <TabsList>
            {floors.map(floor => (
                 <TabsTrigger key={floor} value={floor.toString()}>Этаж {floor}</TabsTrigger>
            ))}
          </TabsList>
          {floors.map(floor => (
            <TabsContent key={floor} value={floor.toString()}>
              <BedGrid floor={floor} />
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
