
import React, { useState, FormEvent, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { BrainKasLogo, GoogleIcon, AppleIcon, ArrowLeftIcon } from '../components/ui/Icons';
import { registerUser } from '../services/api';
import useAuth from '../hooks/useAuth';

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setDbUser } = useAuth();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const emailFromGoogle = location.state?.email || '';
    const idToken = location.state?.idToken || '';

    useEffect(() => {
        if (!idToken) {
            // If user lands here without going through google auth, redirect
            navigate('/login');
        }
    }, [idToken, navigate]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        if (password.length > 0 && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
            setError("PIN must be 6 digits.");
            return;
        }

        setLoading(true);
        try {
            const { user } = await registerUser(idToken, username, pin);
            setDbUser(user);
            navigate('/pin');
        } catch (err) {
            setError('Registration failed. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


  return (
    <div className="flex flex-col h-screen bg-background p-6">
      <header className="flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-text-primary">
          <ArrowLeftIcon />
        </button>
        <div className="flex-grow flex justify-center items-center space-x-2 mr-8">
          <BrainKasLogo className="w-8 h-8" />
          <span className="text-xl font-bold">BrainKas</span>
        </div>
      </header>

      <main className="flex-grow flex flex-col justify-center">
        <div className="text-left mb-8">
          <h1 className="text-3xl font-bold mb-2">Daftar Sekarang!</h1>
          <p className="text-text-secondary">Buat Akunmu dan mulailah mengatur keuanganmu!</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input id="username" label="Username*" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <Input id="email" label="Email*" type="email" value={emailFromGoogle} disabled />
          <Input id="password" label="Password*" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Input id="confirm-password" label="Confirm Password*" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          <Input id="pin" label="Create PIN*" type="text" pattern="\d{6}" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value)} required />
          
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button type="submit" disabled={loading}>{loading ? 'Mendaftar...' : 'Daftar'}</Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-background px-2 text-text-secondary">Atau daftar dengan</span>
          </div>
        </div>

        <div className="space-y-4">
          <Button variant="social" disabled icon={<GoogleIcon />}>Google</Button>
          <Button variant="social" disabled icon={<AppleIcon />}>Apple</Button>
        </div>

        <p className="text-center text-sm text-text-secondary mt-8">
          Sudah punya akun? <Link to="/login" className="font-medium text-primary hover:underline">Masuk</Link>
        </p>
      </main>
    </div>
  );
};

export default RegisterPage;
