
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PinInput from '../components/ui/PinInput';
import useAuth from '../hooks/useAuth';
import { BrainKasLogo } from '../components/ui/Icons';
import { getUserProfile } from '../services/api';

const PinPage: React.FC = () => {
    const navigate = useNavigate();
    const { verifyPin, currentUser, dbUser, setDbUser } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            if (currentUser && !dbUser) {
                try {
                    const idToken = await currentUser.getIdToken();
                    const userProfile = await getUserProfile(idToken);
                    setDbUser(userProfile);
                } catch (e) {
                    console.error("Failed to fetch user profile", e);
                }
            }
        };
        fetchUser();
    }, [currentUser, dbUser, setDbUser]);

    const handlePinComplete = async (pin: string) => {
        setError('');
        setLoading(true);
        const isValid = await verifyPin(pin);
        setLoading(false);

        if (isValid) {
            navigate('/dashboard');
        } else {
            setError('PIN salah. Silakan coba lagi.');
        }
    };
    
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background p-8">
      <div className="text-center">
        <BrainKasLogo className="w-24 h-24 mx-auto mb-6" />
        <h1 className="text-2xl font-semibold mb-1 text-text-primary">
          Halo, {dbUser?.username || 'Fulan'}!
        </h1>
        <p className="text-3xl font-bold text-text-primary mb-8">Selamat Datang!</p>
        
        <PinInput length={6} onComplete={handlePinComplete} />

        {loading && <p className="text-text-secondary mt-4">Memverifikasi...</p>}
        {error && <p className="text-red-500 mt-4">{error}</p>}
      </div>
    </div>
  );
};

export default PinPage;
