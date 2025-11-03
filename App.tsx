
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MembersPage from './pages/MembersPage';
import SportsPage from './pages/SportsPage';
import TrainersPage from './pages/TrainersPage';
import PaymentsPage from './pages/PaymentsPage';
import ReportsPage from './pages/ReportsPage';
import { useClubData } from './hooks/useClubData';
import { ClubDataContext } from './contexts/ClubDataContext';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const clubData = useClubData();

  const clubDataContextValue = useMemo(() => clubData, [clubData]);

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Members':
        return <MembersPage />;
      case 'Sports':
        return <SportsPage />;
      case 'Trainers':
        return <TrainersPage />;
      case 'Payments':
        return <PaymentsPage />;
      case 'Reports':
        return <ReportsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ClubDataContext.Provider value={clubDataContextValue}>
      <div className="flex h-screen bg-gray-100">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </ClubDataContext.Provider>
  );
};

export default App;
