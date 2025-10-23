
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import useAuth from '../hooks/useAuth';
import { BrainKasLogo, GoogleIcon, AppleIcon, ArrowLeftIcon } from '../components/ui/Icons';

const LoginPage: React.FC = () => {
  const { signInWithGoogle, loading } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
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
          <h1 className="text-3xl font-bold mb-2">Selamat Datang!</h1>
          <p className="text-text-secondary">Masuk ke akun Anda untuk mulai mengelola uang dengan teratur!</p>
        </div>

        <form className="space-y-4">
          <Input id="email" label="Email*" type="email" disabled />
          <Input id="password" label="Password*" type="password" disabled />
          <Button type="submit" disabled>Login</Button>
        </form>

        <div className="flex justify-between items-center my-4 text-sm">
          <div className="flex items-center">
            <input type="checkbox" id="remember" className="h-4 w-4 rounded bg-input border-border text-primary focus:ring-primary" disabled/>
            <label htmlFor="remember" className="ml-2 text-text-secondary">Ingatkan saya</label>
          </div>
          <a href="#" className="font-medium text-primary hover:underline">Lupa kata sandi?</a>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-background px-2 text-text-secondary">Atau masuk dengan</span>
          </div>
        </div>

        <div className="space-y-4">
          <Button variant="social" onClick={handleGoogleSignIn} disabled={loading} icon={<GoogleIcon />}>
            {loading ? 'Loading...' : 'Google'}
          </Button>
          <Button variant="social" disabled icon={<AppleIcon />}>Apple</Button>
        </div>

        <p className="text-center text-sm text-text-secondary mt-8">
          Belum punya akun? <Link to="/register" className="font-medium text-primary hover:underline">Daftar sekarang</Link>
        </p>
      </main>
    </div>
  );
};

export default LoginPage;
