'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { parseCSV } from '@/lib/csv';
import type { EquipmentData, AnalysisResult, HistoryItem, AIAnalysis } from '@/lib/types';
import { analyzeEquipmentData } from '@/ai/flows/analyze-data-flow';

import { SidebarProvider, Sidebar, SidebarInset, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { DataUpload } from '@/components/dashboard/data-upload';
import { HistoryPanel } from '@/components/dashboard/history-panel';
import { SummaryStats } from '@/components/dashboard/summary-stats';
import { DataCharts } from '@/components/dashboard/data-charts';
import { DataTable } from '@/components/dashboard/data-table';
import { AIAnalysisCard } from '@/components/dashboard/ai-analysis';
import { Logo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

const HISTORY_KEY = 'dataVizProHistory';

export default function ClientDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isMounted, setIsMounted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isAILoading, setIsAILoading] = React.useState(false);

  const [currentCsvText, setCurrentCsvText] = React.useState<string | null>(null);
  const [currentData, setCurrentData] = React.useState<EquipmentData[] | null>(null);
  const [currentAnalysis, setCurrentAnalysis] = React.useState<AnalysisResult | null>(null);
  const [aiAnalysis, setAIAnalysis] = React.useState<AIAnalysis | null>(null);
  const [currentHistoryId, setCurrentHistoryId] = React.useState<string | null>(null);
  const [history, setHistory] = React.useState<HistoryItem[]>([]);
  const [highlightedType, setHighlightedType] = React.useState<string | null>(null);

  React.useEffect(() => {
    const storedHistory = localStorage.getItem(HISTORY_KEY);
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
    
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.replace('/login');
    } else {
      setIsMounted(true);
    }
  }, [router]);
  
  const updateHistory = (newItem: HistoryItem) => {
    const updatedHistory = [newItem, ...history].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  };

  const handleDataUploaded = (csvText: string, fileName: string) => {
    setIsLoading(true);
    setAIAnalysis(null); // Clear previous AI analysis
    try {
      const result = parseCSV(csvText, fileName);
      if (result) {
        const { data, analysis } = result;
        setCurrentData(data);
        setCurrentAnalysis(analysis);
        setCurrentCsvText(csvText);
        
        const newHistoryItem: HistoryItem = {
          id: `hist_${Date.now()}`,
          name: fileName,
          timestamp: new Date().toISOString(),
          csvText,
          data,
          analysis,
        };
        setCurrentHistoryId(newHistoryItem.id);
        updateHistory(newHistoryItem);

        toast({
            title: "Success",
            description: `Successfully processed ${fileName}.`,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: errorMessage,
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLoadHistory = (id: string) => {
    const historyItem = history.find(item => item.id === id);
    if (historyItem) {
      setCurrentData(historyItem.data);
      setCurrentAnalysis(historyItem.analysis);
      setCurrentCsvText(historyItem.csvText);
      setCurrentHistoryId(historyItem.id);
      setAIAnalysis(null); // Clear AI analysis when loading history
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
    toast({
        title: "History Cleared",
        description: "Your upload history has been removed.",
    });
  };

  const handlePrint = () => {
    if (!currentData) {
        toast({
            variant: "destructive",
            title: "No Data",
            description: "Please upload and visualize data before generating a report."
        });
        return;
    }
    window.print();
  };

  const handleAskAI = async () => {
    if (!currentCsvText) {
      toast({
        variant: "destructive",
        title: "No Data",
        description: "Please upload a CSV file first."
      });
      return;
    }

    setIsAILoading(true);
    setAIAnalysis(null);

    try {
      const result = await analyzeEquipmentData({ csvData: currentCsvText });
      setAIAnalysis(result);
    } catch(error) {
      console.error("AI Analysis Error:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: 'destructive',
        title: 'AI Analysis Failed',
        description: errorMessage,
      });
    } finally {
      setIsAILoading(false);
    }
  };


  if (!isMounted) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex items-center gap-2 text-lg font-semibold">
            <Logo className="h-6 w-6 animate-spin text-primary" />
            <span>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar side="left" className="no-print">
        <SidebarHeader>
           <div className="flex items-center gap-2 text-lg font-semibold">
            <Logo className="h-6 w-6 text-primary" />
            <span>DataViz Pro</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Data Upload</SidebarGroupLabel>
            <DataUpload onDataUploaded={handleDataUploaded} isLoading={isLoading} />
          </SidebarGroup>
          <Separator className="my-2" />
          <SidebarGroup className="flex-grow">
            <HistoryPanel history={history} onLoadHistory={handleLoadHistory} onClearHistory={handleClearHistory} currentId={currentHistoryId} />
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <Header onPrint={handlePrint} onAskAI={handleAskAI} isAILoading={isAILoading} hasData={!!currentData} />
        <main className="flex-1 p-4 md:p-6 printable-content">
          {currentData ? (
            <div className="grid auto-rows-max items-start gap-4 md:gap-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                 <SummaryStats analysis={currentAnalysis} />
              </div>
              { (isAILoading || aiAnalysis) && (
                <div>
                  <AIAnalysisCard analysis={aiAnalysis} isLoading={isAILoading} />
                </div>
              )}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-full lg:col-span-4">
                    <DataCharts 
                      analysis={currentAnalysis} 
                      onHighlight={setHighlightedType} 
                    />
                </div>
                <div className="col-span-full lg:col-span-3">
                    <DataTable 
                      data={currentData} 
                      highlightedType={highlightedType}
                    />
                </div>
              </div>
            </div>
          ) : (
             <div className="flex h-[calc(100vh-8rem)] items-center justify-center rounded-lg border-2 border-dashed">
                <div className="text-center">
                    <h2 className="text-2xl font-bold tracking-tight">No Data Loaded</h2>
                    <p className="text-muted-foreground">Upload a CSV file to visualize your equipment data.</p>
                </div>
            </div>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
