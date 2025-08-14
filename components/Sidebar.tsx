import React from 'react';
import type { Page } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import CardIcon from './icons/CardIcon';
import LoanIcon from './icons/LoanIcon';
import PaymentIcon from './icons/PaymentIcon';
import SettingsIcon from './icons/SettingsIcon';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
  label: Page;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <li
    onClick={onClick}
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${
      isActive
        ? 'bg-accent text-primary'
        : 'text-dark-text hover:bg-secondary hover:text-white'
    }`}
  >
    <span className="w-6 h-6 mr-4">{icon}</span>
    <span className="font-medium">{label}</span>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isOpen, setOpen }) => {
    const navItems: { label: Page; icon: React.ReactNode }[] = [
        { label: 'Dashboard', icon: <DashboardIcon /> },
        { label: 'Cards', icon: <CardIcon /> },
        { label: 'Loans', icon: <LoanIcon /> },
        { label: 'Payments', icon: <PaymentIcon /> },
        { label: 'Settings', icon: <SettingsIcon /> },
    ];
    
    const handleNavigation = (page: Page) => {
        setCurrentPage(page);
        if (window.innerWidth < 768) {
            setOpen(false);
        }
    };

    return (
        <>
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity ${
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => setOpen(false)}
            ></div>
            <aside
                className={`absolute md:relative flex flex-col w-64 bg-primary text-white h-full z-40 transform transition-transform ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                } md:translate-x-0`}
            >
                <div className="flex items-center justify-center h-20 border-b border-secondary">
                    <h1 className="text-2xl font-bold text-accent">FAV Bank</h1>
                </div>
                <nav className="flex-1 p-4">
                    <ul>
                        {navItems.map((item) => (
                            <NavItem
                                key={item.label}
                                label={item.label}
                                icon={item.icon}
                                isActive={currentPage === item.label}
                                onClick={() => handleNavigation(item.label)}
                            />
                        ))}
                    </ul>
                </nav>
                <div className="p-4 border-t border-secondary">
                    <p className="text-sm text-center text-dark-text">&copy; 2024 FAV Bank Inc.</p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
