
import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="8" fill="url(#paint0_linear_1_2)"/>
        <path d="M14 18C14 15.7909 15.7909 14 18 14H31C33.2091 14 35 15.7909 35 18V31C35 33.2091 33.2091 35 31 35H18C15.7909 35 14 33.2091 14 31V18Z" fill="white"/>
        <path d="M20 23C20 22.4477 20.4477 22 21 22H32C32.5523 22 33 22.4477 33 23V29C33 29.5523 32.5523 30 32 30H21C20.4477 30 20 29.5523 20 29V23Z" fill="#E0E7FF"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4A6CF7"/>
                <stop offset="1" stopColor="#6C63FF"/>
            </linearGradient>
        </defs>
    </svg>
);
