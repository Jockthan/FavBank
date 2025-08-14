import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';

const Settings: React.FC = () => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [pin, setPin] = useState('');

    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock API call simulation
        alert('Password change functionality is not implemented in this mock.');
    };

    const handlePinChange = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock API call simulation
        alert('PIN change functionality is not implemented in this mock.');
    };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-primary">Settings</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h3 className="text-xl font-bold text-primary">Profile</h3>
          <p className="text-gray-500 mt-1">Update your personal information.</p>
        </div>
        <div className="md:col-span-2">
            <Card>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" defaultValue="Alex Doe" className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm sm:text-sm" disabled/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" defaultValue="alex.doe@example.com" className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm sm:text-sm" disabled/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input type="tel" defaultValue="+1 (555) 123-4567" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary sm:text-sm"/>
                    </div>
                    <div className="text-right">
                        <Button type="submit">Save Changes</Button>
                    </div>
                </form>
            </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t pt-8">
        <div className="md:col-span-1">
          <h3 className="text-xl font-bold text-primary">Security</h3>
          <p className="text-gray-500 mt-1">Manage your password and transaction PIN.</p>
        </div>
        <div className="md:col-span-2 space-y-6">
            <Card>
                 <form onSubmit={handlePasswordChange} className="space-y-4">
                    <h4 className="text-lg font-semibold text-primary">Change Password</h4>
                    <input type="password" placeholder="Current Password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm sm:text-sm" />
                    <input type="password" placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm sm:text-sm" />
                    <input type="password" placeholder="Confirm New Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm sm:text-sm" />
                    <div className="text-right">
                        <Button type="submit">Update Password</Button>
                    </div>
                 </form>
            </Card>
            <Card>
                <form onSubmit={handlePinChange} className="space-y-4">
                    <h4 className="text-lg font-semibold text-primary">Transaction PIN</h4>
                    <p className="text-sm text-gray-600">Set or change your 4-digit PIN for transaction authorization.</p>
                    <input type="password" placeholder="Enter 4-digit PIN" maxLength={4} value={pin} onChange={e => setPin(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm sm:text-sm" />
                     <div className="text-right">
                        <Button type="submit">Set PIN</Button>
                    </div>
                </form>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
