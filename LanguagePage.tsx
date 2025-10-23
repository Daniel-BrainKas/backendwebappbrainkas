
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';

const LanguagePage: React.FC = () => {
  const [language, setLanguage] = useState('indonesia');
  const navigate = useNavigate();

  const handleNext = () => {
    localStorage.setItem('brainkas_language', language);
    navigate('/login');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background p-8">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-xl font-semibold mb-4 text-text-primary">Choose Your Language</h1>
        <div className="relative mb-8">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full appearance-none bg-input border border-border text-text-primary rounded-lg p-3 pr-10 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          >
            <option value="indonesia">Indonesia</option>
            <option value="english">English</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-secondary">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M5.516 7.548c.436-.446 1.144-.446 1.58 0L10 10.42l2.904-2.872c.436-.446 1.144-.446 1.58 0 .436.446.436 1.167 0 1.613l-3.72 3.68c-.436.446-1.144.446-1.58 0L5.516 9.16c-.436-.446-.436-1.167 0-1.613z" />
            </svg>
          </div>
        </div>
        <Button onClick={handleNext}>Next</Button>
      </div>
    </div>
  );
};

export default LanguagePage;
