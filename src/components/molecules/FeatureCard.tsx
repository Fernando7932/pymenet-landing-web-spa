import type { ReactNode } from 'react';

interface FeatureCardProps {
	icon: ReactNode;
	title: string;
	description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
	return (
		<div className="landing-feature-card group">
			<div className="landing-feature-icon">{icon}</div>
			<h3 className="text-h3 mb-2">{title}</h3>
			<p className="text-body-muted">{description}</p>
		</div>
	);
}
