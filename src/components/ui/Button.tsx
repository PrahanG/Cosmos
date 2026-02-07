import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export default function Button({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={clsx(
                "relative overflow-hidden font-bold tracking-wider transition-all duration-300 transform rounded-sm border-2 focus:outline-none focus:ring-2 focus:ring-offset-2",
                {
                    'bg-stranger-red border-stranger-red text-white hover:bg-red-700 hover:scale-105 shadow-[0_0_15px_rgba(229,9,20,0.5)]': variant === 'primary',
                    'bg-transparent border-neon-blue text-neon-blue hover:bg-neon-blue/10 hover:shadow-[0_0_15px_rgba(4,217,255,0.5)]': variant === 'secondary',
                    'bg-transparent border-current hover:bg-black/5': variant === 'outline',
                    'bg-transparent border-transparent text-gray-300 hover:text-white': variant === 'ghost',

                    'px-4 py-2 text-sm': size === 'sm',
                    'px-6 py-3 text-base': size === 'md',
                    'px-8 py-4 text-lg': size === 'lg',

                    'opacity-50 cursor-not-allowed': disabled || isLoading,
                },
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            <span className={clsx("relative z-10 flex items-center gap-2", { "invisible": isLoading })}>
                {children}
            </span>
            {isLoading && (
                <span className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                </span>
            )}
        </button>
    );
}
