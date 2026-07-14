import { GenericButton } from '@/components/atoms/GenericButton';
import { PLATFORM_URL } from '@/config';

const goToPlatform = () =>
	window.open(PLATFORM_URL, '_blank', 'noopener,noreferrer');

export function LandingNavbar() {
	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<header className="landing-navbar">
			<div className="landing-navbar-inner">
				<div className="flex items-center gap-2">
					<span className="landing-navbar-logo">⬡</span>
					<span className="navbar-title text-primary">PymeNet AI</span>
				</div>

				<nav className="landing-navbar-links">
					<button
						type="button"
						className="landing-nav-link"
						onClick={() => scrollTo('caracteristicas')}
					>
						Características
					</button>
					<button
						type="button"
						className="landing-nav-link"
						onClick={() => scrollTo('planes')}
					>
						Planes
					</button>
				</nav>

				<div className="flex items-center gap-3">
					<GenericButton
						variant="secondary"
						className="text-sm px-4 py-2"
						onClick={() => scrollTo('planes')}
					>
						Ver planes
					</GenericButton>
					<GenericButton
						variant="primary"
						className="text-sm px-4 py-2"
						onClick={goToPlatform}
					>
						Ir a la plataforma
					</GenericButton>
				</div>
			</div>
		</header>
	);
}
