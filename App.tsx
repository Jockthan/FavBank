import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Cards from './components/Cards';
import Loans from './components/Loans';
import Transfers from './components/Transfers';
import Settings from './components/Settings';
import Login from './components/Login';
import Header from './components/Header';
import type { Page } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentPage('Dashboard');
  }, []);

  const renderPage = useCallback(() => {
    const pageProps = { setCurrentPage };
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard {...pageProps} />;
      case 'Cards':
        return <Cards />;
      case 'Loans':
        return <Loans />;
      case 'Payments':
        return <Transfers />;
      case 'Settings':
        return <Settings />;
      default:
        return <Dashboard {...pageProps} />;
    }
  }, [currentPage]);

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen bg-light font-sans">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} 
          onLogout={handleLogout}
          setCurrentPage={setCurrentPage}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light p-4 md:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
