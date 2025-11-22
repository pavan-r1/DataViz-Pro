'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { AIAnalysis } from '@/lib/types';
import { Sparkles, Lightbulb, CheckCircle } from 'lucide-react';

interface AIAnalysisCardProps {
  analysis: AIAnalysis | null;
  isLoading: boolean;
}

export function AIAnalysisCard({ analysis, isLoading }: AIAnalysisCardProps) {
  if (isLoading) {
    return (
      <Card className="card-printable">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>AI Analysis</span>
          </CardTitle>
          <CardDescription>The AI is analyzing your data...</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <Card className="card-printable">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>AI Analysis</span>
        </CardTitle>
        <CardDescription>{analysis.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold flex items-center gap-2 mb-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            Key Insights
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
            {analysis.keyInsights.map((insight, index) => (
              <li key={index}>{insight}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold flex items-center gap-2 mb-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Recommendations
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
            {analysis.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
