
import React from 'react';

export const BrainKasLogo = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <path id="petal" d="M 50,0 A 20,20 0 0,1 70,20 L 50,50 Z" fill="#0D63BF"/>
            <path id="petal-dark" d="M 50,0 A 20,20 0 0,1 70,20 L 50,50 Z" fill="#07376B"/>
        </defs>
        <g transform="translate(50 50)">
            <circle cx="0" cy="0" r="15" fill="#07376B"/>
            <path d="M-10,0 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0" fill="#0D63BF">
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="10s" repeatCount="indefinite"/>
            </path>
            
            <g transform="scale(1.8)">
                {[...Array(12)].map((_, i) => (
                    <use key={i} href="#petal" transform={`rotate(${i * 30})`}/>
                ))}
            </g>
             <g transform="scale(1.3) rotate(15)">
                {[...Array(12)].map((_, i) => (
                    <use key={i} href="#petal-dark" transform={`rotate(${i * 30})`}/>
                ))}
            </g>
        </g>
    </svg>
);


export const GoogleIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

export const AppleIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.226 1.377a3.754 3.754 0 00-2.278.732 3.752 3.752 0 00-1.898 3.125c0 1.54.962 2.766 2.455 3.328a3.75 3.75 0 00-1.399 2.861 3.75 3.75 0 001.275 2.92c.67.643 1.54.963 2.593.963a3.4 3.4 0 002.482-1.018c.989-1.12.989-2.639.112-4.012a3.752 3.752 0 00-2.278-1.54c1.275-.562 1.94-1.63 1.94-3.213a3.75 3.75 0 00-2.05-3.328 3.754 3.754 0 00-1.026-.112zM8.513 10.154a4.43 4.43 0 00-3.355-1.884c-1.33 0-2.482.476-3.444 1.428-1.018 1.018-1.514 2.31-1.514 3.848 0 1.564.524 2.861 1.568 3.876.989.962 2.175 1.428 3.56 1.428a4.43 4.43 0 003.355-1.884c.168-.224.252-.476.252-.756s-.084-.532-.252-.756a3.253 3.253 0 01-1.22-2.52c0-.989.42-1.83.126-2.52z"/>
  </svg>
);

export const ArrowLeftIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
);

export const SendIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
);
