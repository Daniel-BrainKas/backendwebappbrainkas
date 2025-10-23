
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainKasLogo } from '../components/ui/Icons';

const LoadingPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/choose-language');
    }, 2000); // 2-second splash screen

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-text-primary p-6">
      <div className="flex-grow flex items-center justify-center">
        <BrainKasLogo className="w-32 h-32" />
      </div>
      <footer className="text-center pb-8">
        <div className="flex items-center justify-center space-x-2">
            <BrainKasLogo className="w-8 h-8"/>
            <span className="text-xl font-bold">BrainKas</span>
            <span className="text-text-secondary">|</span>
            <span className="text-text-secondary">Cerdas Mengelola Uang</span>
        </div>
        <p className="text-xs text-text-secondary mt-2">
          Copyright © 2025 | Potesai Cerdas Indonesia
        </p>
      </footer>
    </div>
  );
};

export default LoadingPage;
