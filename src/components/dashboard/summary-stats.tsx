'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalysisResult } from '@/lib/types';
import { Sigma, Waves, Gauge, Thermometer } from 'lucide-react';

interface SummaryStatsProps {
  analysis: AnalysisResult | null;
}

const StatCard = ({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType }) => (
  <Card className="card-printable">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium whitespace-nowrap">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export function SummaryStats({ analysis }: SummaryStatsProps) {
  const formatValue = (value: number | undefined) => {
    if (value === undefined || value === null) return 'N/A';
    return value.toLocaleString(undefined, { maximumFractionDigits: 1 });
  };
  
  return (
    <>
      <StatCard
        title="Total Equipment"
        value={formatValue(analysis?.totalCount)}
        icon={Sigma}
      />
      <StatCard
        title="Avg. Flowrate"
        value={formatValue(analysis?.averages.flowrate)}
        icon={Waves}
      />
      <StatCard
        title="Avg. Pressure"
        value={formatValue(analysis?.averages.pressure)}
        icon={Gauge}
      />
      <StatCard
        title="Avg. Temperature"
        value={formatValue(analysis?.averages.temperature)}
        icon={Thermometer}
      />
    </>
  );
}
