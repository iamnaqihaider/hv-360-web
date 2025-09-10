# HV-360 Dashboard

A modern, responsive dashboard application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Interactive Charts**: Multiple chart types using Recharts library
  - Line Charts
  - Bar Charts
  - Pie Charts
  - Area Charts
- **Statistics Cards**: Key metrics display with trend indicators
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Sidebar Navigation**: Collapsible sidebar for easy navigation
- **Top Navigation Bar**: User profile, notifications, and settings

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hv-360
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    └── dashboard/
        ├── Dashboard.tsx          # Main dashboard component
        ├── Navbar.tsx            # Top navigation bar
        └── charts/
            ├── LineChart.tsx     # Line chart component
            ├── BarChart.tsx      # Bar chart component
            ├── PieChart.tsx      # Pie chart component
            ├── AreaChart.tsx     # Area chart component
            └── StatsCard.tsx     # Statistics card component
```

## Components

### Dashboard
The main dashboard component that orchestrates all other components and provides the overall layout.

### Chart Components
- **LineChart**: Displays trend data over time
- **BarChart**: Shows comparative data across categories
- **PieChart**: Represents data distribution
- **AreaChart**: Shows cumulative data trends
- **StatsCard**: Displays key metrics with trend indicators

##
- Create .env file and add these info
NEXT_PUBLIC_API_URL=http://localhost:5555
JWT_SECRET=hv360_medical_dashboard_secret_key_2024

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is licensed under the MIT License.