import { CtaSection } from '@/components/organism/CtaSection';
import { FeaturesSection } from '@/components/organism/FeaturesSection';
import { HeroSection } from '@/components/organism/HeroSection';
import { PricingSection } from '@/components/organism/PricingSection';
import { LandingLayout } from '@/components/templates/LandingLayout';

export function LandingPage() {
	return (
		<LandingLayout>
			<HeroSection />
			<FeaturesSection />
			<PricingSection />
			<CtaSection />
		</LandingLayout>
	);
}
