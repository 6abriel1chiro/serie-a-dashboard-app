# Italian Football Analytics Dashboard

A modern web application for analyzing and visualizing Italian football (soccer) statistics and match data. Built with React, TypeScript, and shadcn/ui, this dashboard provides insights into team performances, player statistics, and match analysis for Italian football leagues.

## Features

- Interactive data visualizations
- Match statistics and analysis
- Team and player performance metrics
- Advanced filtering and search capabilities
- Responsive design for all devices
- Secure authentication with Supabase

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **State Management**: React Query
- **Backend**: Supabase
- **Styling**: Tailwind CSS
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn package manager
- Supabase account (for backend services)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/football-analytics-italian.git
   cd football-analytics-italian
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### Running the Application

1. **Development Mode**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

2. **Production Build**
   ```bash
   npm run build
   # or
   yarn build
   ```
   This will create a `dist` folder with the production build.

3. **Preview Production Build**
   ```bash
   npm run preview
   # or
   yarn preview
   ```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/      # React context providers
├── data/          # Data models and types
├── hooks/         # Custom React hooks
├── lib/           # Utility functions and API clients
├── pages/         # Page components
├── App.tsx        # Main application component
└── main.tsx       # Application entry point
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing component library
- [Vite](https://vitejs.dev/) for the fast development experience
- [Supabase](https://supabase.com/) for the backend services
- [React Query](https://tanstack.com/query) for server state management