'use client';

import * as React from 'react';
import { Bar, BarChart, Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { AnalysisResult } from '@/lib/types';
import { Gauge, Thermometer, Waves } from 'lucide-react';

interface DataChartsProps {
  analysis: AnalysisResult | null;
  onHighlight: (type: string | null) => void;
}

type Metric = 'pressure' | 'temperature' | 'flowrate';

const metricConfig = {
  pressure: {
    label: 'Pressure',
    color: 'hsl(var(--chart-1))',
    icon: Gauge,
  },
  temperature: {
    label: 'Temperature',
    color: 'hsl(var(--chart-2))',
    icon: Thermometer,
  },
  flowrate: {
    label: 'Flowrate',
    color: 'hsl(var(--chart-3))',
    icon: Waves,
  },
};

export function DataCharts({ analysis, onHighlight }: DataChartsProps) {
  const [activeMetric, setActiveMetric] = React.useState<Metric>('pressure');
  const [highlightedBar, setHighlightedBar] = React.useState<string | null>(null);

  const handleMouseEnter = (data: any) => {
    setHighlightedBar(data.type);
    onHighlight(data.type);
  };

  const handleMouseLeave = () => {
    setHighlightedBar(null);
    onHighlight(null);
  };
  
  const chartData = React.useMemo(() => {
    return analysis?.typeDistribution.map(item => ({
      type: item.type,
      count: item.count,
      pressure: item.avgPressure,
      temperature: item.avgTemperature,
      flowrate: item.avgFlowrate,
    })).sort((a,b) => b[activeMetric] - a[activeMetric]) || [];
  }, [analysis, activeMetric]);
  
  const chartConfig = {
    count: { label: 'Count' },
    pressure: { label: 'Avg. Pressure', color: metricConfig.pressure.color },
    temperature: { label: 'Avg. Temperature', color: metricConfig.temperature.color },
    flowrate: { label: 'Avg. Flowrate', color: metricConfig.flowrate.color },
  };

  const ActiveIcon = metricConfig[activeMetric].icon;

  return (
    <Card className="h-full flex flex-col card-printable">
      <CardHeader className="pb-0">
        <CardTitle>Advanced Visualizations</CardTitle>
        <CardDescription>
          Average metrics per equipment type. Use the tabs to switch metrics.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col pt-2">
        <Tabs
          value={activeMetric}
          onValueChange={(value) => setActiveMetric(value as Metric)}
          className="flex-grow flex flex-col"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pressure">
              <Gauge className="mr-2" /> Pressure
            </TabsTrigger>
            <TabsTrigger value="temperature">
              <Thermometer className="mr-2" /> Temperature
            </TabsTrigger>
            <TabsTrigger value="flowrate">
              <Waves className="mr-2" /> Flowrate
            </TabsTrigger>
          </TabsList>
          
          <div className="flex-grow pt-4">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData} margin={{ left: 10, right: 10 }} onMouseLeave={handleMouseLeave}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="type"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    stroke={metricConfig[activeMetric].color}
                    tick={{ fill: metricConfig[activeMetric].color }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <ChartTooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent />}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar
                    yAxisId="left"
                    dataKey={activeMetric}
                    radius={4}
                    name={metricConfig[activeMetric].label}
                    onMouseEnter={handleMouseEnter}
                  >
                    {chartData.map((entry) => (
                        <Cell key={`cell-${entry.type}`} fill={highlightedBar === entry.type ? metricConfig[activeMetric].color : `${metricConfig[activeMetric].color}80`} />
                    ))}
                  </Bar>
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="count"
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth={2}
                    dot={false}
                    name="Equipment Count"
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}
