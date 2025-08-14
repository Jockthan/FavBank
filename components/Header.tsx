import React, { useState, useEffect, useRef } from 'react';
import { fetchDashboardData, fetchNotifications } from '../services/mockApi';
import type { User, Notification as NotificationType, Page } from '../types';
import MenuIcon from './icons/MenuIcon';
import NotificationIcon from './icons/NotificationIcon';
import LogoutIcon from './icons/LogoutIcon';
import SettingsIcon from './icons/SettingsIcon';

interface HeaderProps {
    toggleSidebar: () => void;
    onLogout: () => void;
    setCurrentPage: (page: Page) => void;
}

const useClickOutside = (ref: React.RefObject<any>, handler: () => void) => {
    useEffect(() => {
        const listener = (event: MouseEvent | TouchEvent) => {
            if (!ref.current || ref.current.contains(event.target as Node)) {
                return;
            }
            handler();
        };
        document.addEventListener('mousedown', listener);
        document.addEventListener('touchstart', listener);
        return () => {
            document.removeEventListener('mousedown', listener);
            document.removeEventListener('touchstart', listener);
        };
    }, [ref, handler]);
};


const Header: React.FC<HeaderProps> = ({ toggleSidebar, onLogout, setCurrentPage }) => {
    const [user, setUser] = useState<User | null>(null);
    const [notifications, setNotifications] = useState<NotificationType[]>([]);
    const [isNotificationOpen, setNotificationOpen] = useState(false);
    const [isProfileOpen, setProfileOpen] = useState(false);
    
    const notificationRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);

    useClickOutside(notificationRef, () => setNotificationOpen(false));
    useClickOutside(profileRef, () => setProfileOpen(false));

    useEffect(() => {
        const loadData = async () => {
            const { user } = await fetchDashboardData();
            setUser(user);
            const fetchedNotifications = await fetchNotifications();
            setNotifications(fetchedNotifications);
        };
        loadData();
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="flex items-center justify-between p-4 bg-white shadow-md h-20">
            <button onClick={toggleSidebar} className="md:hidden text-primary">
                <MenuIcon />
            </button>
            <div className="hidden md:block">
                <h2 className="text-2xl font-bold text-primary">Welcome back, {user?.name.split(' ')[0]}!</h2>
                <p className="text-sm text-gray-500">Here's your financial overview for today.</p>
            </div>
            <div className="flex items-center space-x-4">
                <div className="relative" ref={notificationRef}>
                    <button onClick={() => setNotificationOpen(!isNotificationOpen)} className="relative text-gray-500 hover:text-primary">
                        <NotificationIcon className="h-6 w-6" />
                        {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 block h-4 w-4 rounded-full bg-red-500 ring-2 ring-white text-white text-xs font-bold">{unreadCount}</span>
                        )}
                    </button>
                    {isNotificationOpen && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-20">
                            <div className="p-4 font-bold border-b">Notifications</div>
                            <div className="max-h-96 overflow-y-auto">
                                {notifications.map(n => (
                                    <div key={n.id} className={`p-4 border-b hover:bg-light ${!n.read ? 'bg-blue-50' : ''}`}>
                                        <p className="text-sm text-gray-700">{n.message}</p>
                                        <p className="text-xs text-gray-400 mt-1">{n.date}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="relative" ref={profileRef}>
                    {user && (
                        <button onClick={() => setProfileOpen(!isProfileOpen)} className="flex items-center space-x-2">
                            <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                            <span className="hidden md:block font-semibold text-primary">{user.name}</span>
                        </button>
                    )}
                    {isProfileOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-20 py-1">
                             <a
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setCurrentPage('Settings');
                                    setProfileOpen(false);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-light"
                            >
                                <SettingsIcon className="w-5 h-5 mr-3" />
                                Settings
                            </a>
                            <a
                                href="#"
                                onClick={(e) => { e.preventDefault(); onLogout(); }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-light"
                            >
                                <LogoutIcon className="w-5 h-5 mr-3" />
                                Logout
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
