'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import type { EquipmentData } from '@/lib/types';
import { cn } from '@/lib/utils';

interface DataTableProps {
  data: EquipmentData[];
  highlightedType: string | null;
}

const ROWS_PER_PAGE = 10;

export function DataTable({ data, highlightedType }: DataTableProps) {
  const [currentPage, setCurrentPage] = React.useState(1);
  const totalPages = Math.ceil(data.length / ROWS_PER_PAGE);

  const paginatedData = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
    return data.slice(startIndex, startIndex + ROWS_PER_PAGE);
  }, [data, currentPage]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [data]);
  
  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  
  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <Card className="h-full flex flex-col card-printable">
      <CardHeader>
        <CardTitle>Equipment Data</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col p-0">
        <ScrollArea className="flex-grow h-0">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Flowrate</TableHead>
                <TableHead className="text-right">Pressure</TableHead>
                <TableHead className="text-right">Temp.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((item, index) => (
                <TableRow
                  key={index}
                  className={cn(
                    'transition-colors',
                    highlightedType && item.Type !== highlightedType && 'opacity-30',
                    highlightedType && item.Type === highlightedType && 'bg-muted'
                  )}
                >
                  <TableCell className="font-medium">{item['Equipment Name']}</TableCell>
                  <TableCell>{item.Type}</TableCell>
                  <TableCell className="text-right">{item.Flowrate.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{item.Pressure.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{item.Temperature.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
        {totalPages > 1 && (
          <div className="flex items-center justify-end space-x-2 p-4 border-t">
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevPage}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
