import type { ReactNode } from 'react';

interface BadgeProps {
	children: ReactNode;
	variant?: 'primary' | 'success' | 'warning' | 'recommended';
	className?: string;
}

export function Badge({
	children,
	variant = 'primary',
	className = '',
}: BadgeProps) {
	const variants = {
		primary: 'bg-primary-light text-primary border border-primary/20',
		success: 'bg-green-50 text-success border border-green-200',
		warning: 'bg-amber-50 text-amber-700 border border-amber-200',
		recommended: 'bg-primary text-white border border-primary',
	};

	return (
		<span
			className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
		>
			{children}
		</span>
	);
}
