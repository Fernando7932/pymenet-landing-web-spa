import type { ReactNode } from 'react';

import { LandingFooter } from '@/components/organism/LandingFooter';
import { LandingNavbar } from '@/components/organism/LandingNavbar';

interface LandingLayoutProps {
	children: ReactNode;
}

export function LandingLayout({ children }: LandingLayoutProps) {
	return (
		<div className="flex flex-col min-h-screen bg-white">
			<LandingNavbar />
			<main className="flex-1 pt-16">{children}</main>
			<LandingFooter />
		</div>
	);
}
