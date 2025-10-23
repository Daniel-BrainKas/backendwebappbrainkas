
import React from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { ArrowLeftIcon, BrainKasLogo } from '../components/ui/Icons';

const SettingsPage: React.FC = () => {
    const { signOutUser, dbUser } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { name: "Pengaturan Aplikasi", icon: "⚙️" },
        { name: "Langganan", icon: "💎" },
        { name: "Referral", icon: "👥" },
        { name: "Panduan Penggunaan Aplikasi", icon: "ℹ️" },
        { name: "Kebijakan Privasi", icon: "📜" },
        { name: "Syarat & Ketentuan", icon: "📄" },
        { name: "Pusat Bantuan / FAQ", icon: "💬" },
        { name: "Hubungi kami", icon: "📞" },
    ];
    
    const actionItems = [
        { name: 'Switch Akun Saldo', icon: '👥' },
        { name: 'Kalkulator', icon: '🧮' },
        { name: 'Kalender', icon: '📅' },
    ];

    return (
        <div className="flex flex-col h-screen bg-background text-text-primary">
            <header className="flex items-center p-4">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                    <ArrowLeftIcon />
                </button>
                 <div className="flex-grow flex justify-center items-center space-x-2 mr-8">
                    <BrainKasLogo className="w-8 h-8"/>
                    <span className="text-xl font-bold">BrainKas</span>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto px-4 pb-4">
                <div className="bg-primary text-white p-4 rounded-xl mb-6">
                    <h2 className="text-xl font-bold">{dbUser?.username || 'Fulan bin Fulan'}</h2>
                    <p className="text-sm opacity-80">{dbUser?.email || 'fulan@example.com'}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center mb-6">
                    {actionItems.map(item => (
                        <button key={item.name} className="flex flex-col items-center p-3 bg-card rounded-lg hover:bg-border transition-colors">
                            <span className="text-2xl mb-1">{item.icon}</span>
                            <span className="text-xs text-text-secondary">{item.name}</span>
                        </button>
                    ))}
                </div>

                <div className="space-y-2">
                    {menuItems.map(item => (
                        <button key={item.name} className="w-full flex items-center justify-between p-3 bg-card rounded-lg hover:bg-border transition-colors text-left">
                            <span className="text-text-primary">{item.name}</span>
                            <span className="text-lg">{item.icon}</span>
                        </button>
                    ))}
                    <button onClick={signOutUser} className="w-full flex items-center p-3 bg-card rounded-lg hover:bg-border transition-colors text-left text-red-500">
                        <span className="mr-2">➡️</span>
                        Log out
                    </button>
                </div>
            </main>
            
            <footer className="text-center py-4 px-4 text-xs text-text-secondary">
                 <BrainKasLogo className="w-8 h-8 mx-auto mb-2"/>
                <p>Copyright © 2025 | Potesai Cerdas Indonesia</p>
                <p>App Version: 1.0.0</p>
            </footer>
        </div>
    );
};

export default SettingsPage;
