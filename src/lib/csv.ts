import type { EquipmentData, AnalysisResult } from './types';

// This is a more robust CSV parser.
const robustCSVParse = (csvText: string): string[][] => {
  const rows = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotedField = false;

  // Normalize line endings to \n and trim trailing newlines
  const text = csvText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotedField) {
      if (char === '"') {
        if (nextChar === '"') { // Escaped quote
          currentField += '"';
          i++; // Skip next quote
        } else {
          inQuotedField = false;
        }
      } else {
        currentField += char;
      }
    } else {
      if (char === '"' && currentField === '') {
        inQuotedField = true;
      } else if (char === ',') {
        currentRow.push(currentField.trim());
        currentField = '';
      } else if (char === '\n') {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += char;
      }
    }
  }

  // Add the last field and row if the file doesn't end with a newline
  if (currentField || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    rows.push(currentRow);
  }
  
  return rows.filter(row => row.length > 1 || (row.length === 1 && row[0] !== ''));
};


export const parseCSV = (csvText: string, fileName: string): { data: EquipmentData[], analysis: AnalysisResult } | null => {
  try {
    const table = robustCSVParse(csvText);
    if (table.length < 2) throw new Error("CSV must have a header and at least one data row.");
    
    // Trim, remove BOM, and clean headers
    const headers = table[0].map(h => h.trim().replace(/^\uFEFF/, ''));

    if (headers.length === 0 || headers.every(h => h === '')) {
        throw new Error("Could not parse header row. Please check CSV format.");
    }
    
    const requiredHeaders = ['Equipment Name', 'Type', 'Flowrate', 'Pressure', 'Temperature'];
    const headerMapping: Record<string, string> = {};
    const foundHeaders: string[] = [];

    requiredHeaders.forEach(reqHeader => {
        const reqHeaderLower = reqHeader.toLowerCase();
        // More robust matching: case-insensitive, ignores quotes and extra spaces
        const matchedHeader = headers.find(h => 
            h.toLowerCase().trim().replace(/^"|"$/g, '') === reqHeaderLower
        );
        if (matchedHeader) {
            headerMapping[reqHeader] = matchedHeader;
            foundHeaders.push(reqHeader);
        }
    });

    const missingHeaders = requiredHeaders.filter(h => !foundHeaders.includes(h));
    if (missingHeaders.length > 0) {
        throw new Error(`Missing required CSV column(s): ${missingHeaders.join(', ')}`);
    }

    const dataLines = table.slice(1);

    const data = dataLines.map((values, index) => {
      if (values.length !== headers.length) {
        console.warn(`Row ${index + 2}: Mismatched number of columns. Expected ${headers.length}, got ${values.length}. Skipping.`);
        return null;
      }
      
      const entry: any = {};
      let isValidEntry = true;
      
      requiredHeaders.forEach(reqHeader => {
          const originalHeader = headerMapping[reqHeader];
          const headerIndex = headers.indexOf(originalHeader);
          const value = values[headerIndex] ? values[headerIndex].trim() : '';

          if (reqHeader === 'Flowrate' || reqHeader === 'Pressure' || reqHeader === 'Temperature') {
            const numValue = parseFloat(value);
            if (isNaN(numValue)) {
                console.warn(`Invalid numeric value '${value}' for ${reqHeader} in row ${index + 2}. Skipping row.`);
                isValidEntry = false;
            }
            entry[reqHeader] = numValue;
          } else {
            entry[reqHeader] = value.replace(/^"|"$/g, ''); // remove surrounding quotes from data fields
          }
      });
      
      if (!isValidEntry) return null;

      // Rename properties to match EquipmentData type
      return {
        'Equipment Name': entry['Equipment Name'],
        'Type': entry['Type'],
        'Flowrate': entry['Flowrate'],
        'Pressure': entry['Pressure'],
        'Temperature': entry['Temperature'],
      } as EquipmentData;

    }).filter((e): e is EquipmentData => e !== null && !!e['Equipment Name'] && !!e.Type);

    if (data.length === 0) {
        throw new Error("No valid data rows found in the CSV file.");
    }
    
    const analysis = analyzeData(data);
    return { data, analysis };

  } catch (error) {
    console.error("CSV Parsing Error:", error);
    if (error instanceof Error) {
        throw error;
    }
    throw new Error("An unknown error occurred during CSV parsing.");
  }
};

export const analyzeData = (data: EquipmentData[]): AnalysisResult => {
    const totalCount = data.length;
    if (totalCount === 0) {
        return { totalCount: 0, averages: { flowrate: 0, pressure: 0, temperature: 0 }, typeDistribution: [] };
    }

    const sums = data.reduce((acc, item) => {
        acc.flowrate += item.Flowrate;
        acc.pressure += item.Pressure;
        acc.temperature += item.Temperature;
        return acc;
    }, { flowrate: 0, pressure: 0, temperature: 0 });

    const averages = {
        flowrate: sums.flowrate / totalCount,
        pressure: sums.pressure / totalCount,
        temperature: sums.temperature / totalCount,
    };

    const typeCounts: Record<string, { count: number, totalPressure: number, totalTemperature: number, totalFlowrate: number }> = {};
    
    data.forEach(item => {
        if (!typeCounts[item.Type]) {
            typeCounts[item.Type] = { count: 0, totalPressure: 0, totalTemperature: 0, totalFlowrate: 0 };
        }
        typeCounts[item.Type].count++;
        typeCounts[item.Type].totalPressure += item.Pressure;
        typeCounts[item.Type].totalTemperature += item.Temperature;
        typeCounts[item.Type].totalFlowrate += item.Flowrate;
    });

    const typeDistribution = Object.entries(typeCounts).map(([type, values]) => ({
      type,
      count: values.count,
      avgPressure: values.totalPressure / values.count,
      avgTemperature: values.totalTemperature / values.count,
      avgFlowrate: values.totalFlowrate / values.count,
    })).sort((a,b) => b.count - a.count);

    return { totalCount, averages, typeDistribution };
};
