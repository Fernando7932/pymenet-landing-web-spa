import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'primary' | 'secondary' | 'danger';
}

export function GenericButton({
	children,
	variant = 'primary',
	className = '',
	...props
}: ButtonProps) {
	const baseStyles = 'px-4 py-2 rounded-lg transition-all duration-200';
	const variants = {
		primary:
			'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow',
		secondary:
			'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200',
		danger: 'bg-rose-500 hover:bg-rose-600 text-white shadow-sm hover:shadow',
	};

	return (
		<button
			type="button"
			className={`${baseStyles} ${variants[variant]} ${className}`}
			{...props}
		>
			{children}
		</button>
	);
}
