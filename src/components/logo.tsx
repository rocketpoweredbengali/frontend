import { Moon } from 'lucide-react';
import Link from 'next/link';
import type { FC } from 'react';

interface LogoProps {
  className?: string;
}

const Logo: FC<LogoProps> = ({ className }) => {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <Moon className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold text-foreground">HerCycle</span>
    </Link>
  );
};

export default Logo;
