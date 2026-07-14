import { GenericButton } from '@/components/atoms/GenericButton';
import { PLATFORM_URL } from '@/config';

const goToPlatform = () =>
	window.open(PLATFORM_URL, '_blank', 'noopener,noreferrer');

export function CtaSection() {
	return (
		<section id="cta" className="landing-cta-section">
			<div className="landing-cta-bg" aria-hidden="true" />
			<div className="landing-section-container relative">
				<div className="landing-cta-content">
					<h2 className="landing-cta-title">
						Empieza a tomar mejores decisiones hoy
					</h2>
					<p className="landing-cta-description">
						Únete a cientos de pymes que ya usan PymeNet AI para entender sus
						datos sin necesitar conocimientos técnicos.
					</p>
					<div className="landing-cta-actions">
						<GenericButton
							variant="secondary"
							className="landing-cta-btn-light"
							onClick={goToPlatform}
						>
							Ir a la plataforma →
						</GenericButton>
						<GenericButton
							variant="secondary"
							className="landing-cta-btn-ghost"
							onClick={() =>
								document
									.getElementById('planes')
									?.scrollIntoView({ behavior: 'smooth' })
							}
						>
							Ver todos los planes
						</GenericButton>
					</div>
				</div>
			</div>
		</section>
	);
}
