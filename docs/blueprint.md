# **App Name**: ChemDataVis

## Core Features:

- CSV Upload: Allow users to upload a CSV file containing chemical equipment data through both web and desktop interfaces.
- Data Summary API: Django API to return total count, averages, and equipment type distribution from the uploaded CSV data.
- Data Visualization: Display data in tables and charts using React.js + Chart.js (Web) and PyQt5 + Matplotlib (Desktop).
- History Management: Store the last 5 uploaded datasets with summary statistics using SQLite database.
- PDF Report Generation: Generate a PDF report of the visualized data and summary.
- Basic Authentication: Implement basic authentication for accessing the data and API endpoints.

## Style Guidelines:

- Primary color: Deep Indigo (#3F51B5) to evoke trust and analytical precision, reflecting the scientific nature of the data.
- Background color: Very light gray (#F5F5F5) to provide a clean, neutral backdrop that ensures data readability.
- Accent color: Teal (#009688) for interactive elements and highlights, adding a touch of vibrancy and modernity.
- Body and headline font: 'Inter', a sans-serif font providing a clean and modern look, ideal for data-heavy applications.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use clear, scientific-style icons to represent different equipment types and data functions.
- Subtle transitions and animations when loading and updating data visualizations.