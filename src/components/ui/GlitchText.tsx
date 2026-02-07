import clsx from 'clsx';

interface GlitchTextProps {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export default function GlitchText({ text, className, as: Component = 'h1' }: GlitchTextProps) {
    return (
        <Component className={clsx("relative inline-block", className)}>
            <span className="relative z-10">{text}</span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-stranger-red opacity-70 animate-glitch" aria-hidden="true">
                {text}
            </span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-neon-blue opacity-70 animate-glitch" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} aria-hidden="true">
                {text}
            </span>
        </Component>
    );
}
