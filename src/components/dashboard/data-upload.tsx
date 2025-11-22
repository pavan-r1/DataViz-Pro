'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DataUploadProps {
  onDataUploaded: (content: string, fileName: string) => void;
  isLoading: boolean;
}

export function DataUpload({ onDataUploaded, isLoading }: DataUploadProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        setSelectedFile(file);
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a valid .csv file.',
        });
        setSelectedFile(null);
      }
    }
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleProcessFile = () => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        onDataUploaded(text, selectedFile.name);
      };
      reader.onerror = () => {
        toast({
          variant: 'destructive',
          title: 'File Read Error',
          description: 'There was an error reading the file.',
        });
      };
      reader.readAsText(selectedFile);
    }
  };

  return (
    <div className="flex flex-col gap-4">
        <div 
          className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
          onClick={handleUploadClick}
        >
            <UploadCloud className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground text-center">
                {selectedFile ? selectedFile.name : 'Click to browse or drag & drop'}
            </p>
            <Input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".csv"
                onChange={handleFileChange}
            />
        </div>
      <Button onClick={handleProcessFile} disabled={!selectedFile || isLoading}>
        {isLoading ? 'Processing...' : 'Visualize Data'}
      </Button>
    </div>
  );
}
