# DataViz Pro

**Advanced Data Visualization & Analysis Platform**

A modern, AI-powered web application for visualizing and analyzing chemical equipment operational data. Built with Next.js, React, and Google Genkit AI, DataViz Pro enables data-driven decision-making through intuitive dashboards, real-time analysis, and AI-powered insights.

---

## Features

### Data Visualization
- **Interactive Charts & Graphs**: Visualize equipment data with responsive, interactive charts powered by Recharts
- **Summary Statistics**: Quick overview of key metrics (averages, counts, distributions)
- **Data Tables**: Detailed tabular view of equipment parameters with sorting and filtering
- **Type Distribution Analysis**: Analyze equipment by type with average metrics per category

### CSV Data Processing
- **Drag & Drop Upload**: Easily upload CSV files with intuitive drag-and-drop interface
- **Automatic Parsing**: Smart CSV parser that extracts equipment data (Equipment Name, Type, Flowrate, Pressure, Temperature)
- **Real-time Processing**: Instant data validation and visualization
- **Error Handling**: Comprehensive error messages for invalid data formats

### AI-Powered Analysis
- **Intelligent Insights**: Google Genkit AI analyzes your data to identify trends and patterns
- **Smart Recommendations**: Get actionable recommendations based on your equipment data
- **Context-Aware Prompts**: AI understands chemical equipment operations and provides domain-specific insights

### History Management
- **Recent Analysis Tracking**: Automatically saves your last 5 analyses
- **One-Click Restore**: Quickly reload previous analyses without re-uploading
- **Persistent Storage**: Local storage keeps your history across sessions
- **Timestamped Records**: Know exactly when each analysis was performed

### Report Generation
- **Print-Ready Reports**: Generate professional PDF reports of your analysis
- **Customizable Output**: Include charts, tables, and AI insights in your reports
- **Print Preview**: Preview your report before generating

### Authentication
- **Secure Access**: Login system with session management
- **Demo Credentials**: Pre-configured demo account for testing
  - Email: `demo@example.com`
  - Password: `demopassword`

### User Interface
- **Dark Mode**: Professional dark theme optimized for data analysis
- **Responsive Design**: Works seamlessly on desktop and tablet devices
- **Sidebar Navigation**: Quick access to history and main features
- **Toast Notifications**: Real-time feedback for all user actions

---

## Expected CSV Format

Your data should be in CSV format with the following columns:

```csv
Equipment Name,Type,Flowrate,Pressure,Temperature
Reactor-1,Reactor,45.2,120.5,85.3
Pump-1,Pump,32.1,98.2,62.1
Heat-Exchanger-1,Heat Exchanger,28.5,110.0,75.8
```

**Required Columns:**
- `Equipment Name`: Name of the equipment
- `Type`: Equipment category (e.g., Reactor, Pump, Heat Exchanger)
- `Flowrate`: Flow rate value (numeric)
- `Pressure`: Pressure value (numeric)
- `Temperature`: Temperature value (numeric)

---

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Internet connection (for Google Genkit AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dataviz-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_KEY=your_genkit_api_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:9002`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run genkit:dev` | Start Genkit AI development server |
| `npm run genkit:watch` | Watch and reload Genkit flows |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata and favicon
│   ├── page.tsx            # Dashboard page
│   └── login/
│       └── page.tsx        # Login page
├── ai/
│   ├── genkit.ts           # Genkit AI configuration
│   ├── dev.ts              # AI development setup
│   └── flows/
│       └── analyze-data-flow.ts  # Equipment data analysis flow
├── components/
│   ├── client-dashboard.tsx     # Main dashboard component
│   ├── layout/
│   │   └── header.tsx           # Header with user menu
│   ├── dashboard/
│   │   ├── data-upload.tsx      # CSV upload component
│   │   ├── data-charts.tsx      # Chart visualizations
│   │   ├── data-table.tsx       # Data table view
│   │   ├── summary-stats.tsx    # Statistics cards
│   │   ├── history-panel.tsx    # Analysis history sidebar
│   │   └── ai-analysis.tsx      # AI insights display
│   └── ui/                      # Reusable UI components
├── lib/
│   ├── types.ts            # TypeScript type definitions
│   ├── csv.ts              # CSV parsing utilities
│   ├── utils.ts            # Helper utilities
│   └── placeholder-images.ts
├── hooks/
│   ├── use-toast.ts        # Toast notification hook
│   └── use-mobile.tsx      # Mobile detection hook
```

---

## Technologies Used

### Frontend
- **Next.js 15.3.3** - React framework with App Router
- **React 18.3.1** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Recharts 2.15.1** - Interactive charts

### UI Components
- **Radix UI** - Headless component library
- **Lucide React** - Icon library
- **React Hook Form** - Form management
- **Zod** - Schema validation

### AI & Backend
- **Google Genkit** - AI workflow framework
- **Genkit Google GenAI** - Google's AI models integration

### Database & Storage
- **Firebase 11.9.1** - Backend services

### Development
- **TypeScript** - Static type checking
- **ESLint** - Code linting
- **Turbopack** - Fast bundler

---

## How It Works

### 1. **Data Upload**
   - User uploads a CSV file containing equipment data
   - File is validated for correct format and columns
   - Data is parsed into structured JavaScript objects

### 2. **Analysis**
   - CSV data is automatically analyzed to calculate:
     - Total equipment count
     - Average flowrate, pressure, and temperature
     - Equipment distribution by type
     - Per-type statistics

### 3. **Visualization**
   - Data is displayed through multiple interactive views:
     - Summary statistics cards
     - Distribution charts (type breakdown)
     - Line charts (metric trends)
     - Detailed data table

### 4. **AI Insights**
   - Raw CSV data is sent to Google Genkit AI
   - AI analyzes patterns and generates:
     - Executive summary of findings
     - Key insights and observations
     - Actionable recommendations

### 5. **History & Persistence**
   - Analysis results are automatically saved to browser's local storage
   - Up to 5 recent analyses are retained
   - Users can reload previous analyses instantly

### 6. **Report Generation**
   - Combines all visualizations and insights
   - Print-friendly format for PDF export
   - Includes charts, tables, and AI analysis

---

## Authentication & Security

DataViz Pro includes a simple authentication layer:
- Session management via `localStorage`
- Demo credentials for testing
- Protected routes redirect unauthorized users to login
- User information displayed in header dropdown

For production, integrate with your authentication provider:
- Firebase Authentication
- Auth0
- NextAuth.js
- Custom API authentication

---

## Sample Use Cases

1. **Chemical Plant Operations**
   - Monitor reactor temperatures and pressures
   - Track pump performance metrics
   - Identify equipment that needs maintenance

2. **Equipment Performance Analysis**
   - Compare performance across equipment types
   - Detect anomalies in operational parameters
   - Generate maintenance reports

3. **Data-Driven Decision Making**
   - Identify optimization opportunities
   - Support capacity planning
   - Document historical analysis for compliance

---

## Customization

### Adding New Equipment Types
Edit `src/lib/csv.ts` to add validation for new equipment types.

### Modifying AI Analysis
Update the prompt in `src/ai/flows/analyze-data-flow.ts` to customize AI insights.

### Styling Changes
Tailwind CSS configuration is in `tailwind.config.ts`. Modify theme colors and components as needed.

### Adding New Charts
Create new chart components in `src/components/dashboard/` using Recharts.

---

## License

This project is private and confidential.

---

## Support

For issues or questions, please contact the development team or create an issue in the repository.

---

**Built for data visualization and analysis**
