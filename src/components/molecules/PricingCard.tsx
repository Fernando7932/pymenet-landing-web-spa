import { HiCheck } from 'react-icons/hi';

import type { ReactNode } from 'react';

import { Badge } from '@/components/atoms/Badge';
import { GenericButton } from '@/components/atoms/GenericButton';
import { PLATFORM_URL } from '@/config';

const goToPlatform = () =>
	window.open(PLATFORM_URL, '_blank', 'noopener,noreferrer');

interface PricingCardProps {
	name: string;
	price: string;
	priceUnit?: string;
	description?: string;
	features: string[];
	recommended?: boolean;
	badge?: string;
	onSelect?: () => void;
	children?: ReactNode;
}

export function PricingCard({
	name,
	price,
	priceUnit = '/ mes',
	description,
	features,
	recommended = false,
	badge,
	onSelect,
	children,
}: PricingCardProps) {
	return (
		<div
			className={`landing-pricing-card ${recommended ? 'landing-pricing-card-recommended' : ''}`}
		>
			{recommended && (
				<div className="landing-pricing-badge-wrap">
					<Badge variant="recommended">{badge ?? 'Recomendado'}</Badge>
				</div>
			)}

			<div className="mb-4">
				<h3 className="text-h2 mb-1">{name}</h3>
				{description && (
					<p className="text-body-muted text-xs">{description}</p>
				)}
			</div>

			<div className="landing-pricing-price">
				<span className="landing-pricing-amount">{price}</span>
				<span className="landing-pricing-unit">{priceUnit}</span>
			</div>

			<ul className="landing-pricing-features">
				{features.map((feature) => (
					<li key={feature} className="landing-pricing-feature-item">
						<HiCheck className="landing-pricing-check" />
						<span className="text-body">{feature}</span>
					</li>
				))}
			</ul>

			{children && <div className="mt-2 mb-4">{children}</div>}

			<GenericButton
				variant={recommended ? 'primary' : 'secondary'}
				className="w-full justify-center py-2.5 text-sm font-semibold mt-auto"
				onClick={onSelect ?? goToPlatform}
			>
				Comenzar con {name}
			</GenericButton>
		</div>
	);
}
