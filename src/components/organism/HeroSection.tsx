import { GenericButton } from '@/components/atoms/GenericButton';
import { PLATFORM_URL } from '@/config';

const goToPlatform = () =>
	window.open(PLATFORM_URL, '_blank', 'noopener,noreferrer');

export function HeroSection() {
	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<section id="hero" className="landing-hero">
			<div className="landing-hero-bg" aria-hidden="true" />
			<div className="landing-section-container">
				<div className="landing-hero-content">
					<div className="landing-hero-badge">
						<span className="landing-hero-badge-dot" />
						Inteligencia Artificial para tu negocio
					</div>

					<h1 className="landing-hero-title">
						Convierte tus datos en{' '}
						<span className="landing-hero-title-highlight">
							decisiones inteligentes
						</span>{' '}
						con IA
					</h1>

					<p className="landing-hero-description">
						PymeNet AI transforma tus archivos CSV y Excel en dashboards
						automáticos y análisis conversacionales. Pregunta en lenguaje
						natural y obtén respuestas basadas en tus propios datos, en
						segundos.
					</p>

					<div className="landing-hero-actions">
						<GenericButton
							variant="primary"
							className="landing-cta-btn-primary"
							onClick={goToPlatform}
						>
							Comenzar ahora
						</GenericButton>
						<GenericButton
							variant="secondary"
							className="landing-cta-btn-secondary"
							onClick={() => scrollTo('planes')}
						>
							Ver planes
						</GenericButton>
					</div>

					<div className="landing-hero-stats">
						<div className="landing-hero-stat">
							<span className="landing-hero-stat-value">500+</span>
							<span className="landing-hero-stat-label">Pymes activas</span>
						</div>
						<div className="landing-hero-stat-divider" aria-hidden="true" />
						<div className="landing-hero-stat">
							<span className="landing-hero-stat-value">99.9%</span>
							<span className="landing-hero-stat-label">
								Uptime garantizado
							</span>
						</div>
						<div className="landing-hero-stat-divider" aria-hidden="true" />
						<div className="landing-hero-stat">
							<span className="landing-hero-stat-value">{'< 2s'}</span>
							<span className="landing-hero-stat-label">
								Tiempo de respuesta IA
							</span>
						</div>
					</div>
				</div>

				<div className="landing-hero-visual" aria-hidden="true">
					<div className="landing-dashboard-mockup">
						<div className="landing-mockup-header">
							<div className="landing-mockup-dots">
								<span className="landing-mockup-dot bg-rose-400" />
								<span className="landing-mockup-dot bg-amber-400" />
								<span className="landing-mockup-dot bg-green-400" />
							</div>
							<span className="text-xs text-slate-400 font-mono">
								dashboard.pymenet.ai
							</span>
						</div>
						<div className="landing-mockup-body">
							<div className="landing-mockup-chart">
								{[65, 80, 55, 90, 70, 85, 95].map((h, i) => (
									<div
										key={`bar-${i}`}
										className="landing-mockup-bar"
										style={{ height: `${h}%` }}
									/>
								))}
							</div>
							<div className="landing-mockup-chat">
								<div className="landing-mockup-msg landing-mockup-msg-user">
									¿Cuál fue el mejor mes?
								</div>
								<div className="landing-mockup-msg landing-mockup-msg-ai">
									📊 Julio fue el mes con mayor rendimiento: +32% vs promedio.
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
