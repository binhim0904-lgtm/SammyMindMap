import React from 'react';

export const BackgroundVisuals: React.FC = () => {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10" aria-hidden="true">
            <div className="absolute top-[-10%] left-[-20%] w-[50vw] h-[50vw] bg-gradient-to-br from-blue-100 via-purple-100 to-transparent rounded-full opacity-30 blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-[-15%] right-[-15%] w-[45vw] h-[45vw] bg-gradient-to-tl from-green-100 via-sky-100 to-transparent rounded-full opacity-20 blur-3xl animate-pulse-slower"></div>
        </div>
    )
}
