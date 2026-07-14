import { PLATFORM_URL } from '@/config';

export function LandingFooter() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="landing-footer">
			<div className="landing-section-container">
				<div className="landing-footer-grid">
					{/* Brand */}
					<div className="landing-footer-brand">
						<div className="flex items-center gap-2 mb-3">
							<span className="landing-navbar-logo">⬡</span>
							<span className="navbar-title text-primary">PymeNet AI</span>
						</div>
						<p className="text-body-muted text-xs leading-relaxed">
							Plataforma de inteligencia de negocio con IA para pequeñas y
							medianas empresas. Convierte tus datos en decisiones en minutos.
						</p>
					</div>

					{/* Producto */}
					<div>
						<h4 className="landing-footer-heading">Producto</h4>
						<ul className="landing-footer-links">
							<li>
								<a href="#caracteristicas" className="landing-footer-link">
									Características
								</a>
							</li>
							<li>
								<a href="#planes" className="landing-footer-link">
									Planes y precios
								</a>
							</li>
							<li>
								<a
									href={PLATFORM_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="landing-footer-link"
								>
									Ir a la plataforma
								</a>
							</li>
						</ul>
					</div>

					{/* Soporte */}
					<div>
						<h4 className="landing-footer-heading">Soporte</h4>
						<ul className="landing-footer-links">
							<li>
								<a href="#" className="landing-footer-link">
									Documentación
								</a>
							</li>
							<li>
								<a href="#" className="landing-footer-link">
									Contacto
								</a>
							</li>
							<li>
								<a href="#" className="landing-footer-link">
									Estado del servicio
								</a>
							</li>
						</ul>
					</div>

					{/* Legal */}
					<div>
						<h4 className="landing-footer-heading">Legal</h4>
						<ul className="landing-footer-links">
							<li>
								<a href="#" className="landing-footer-link">
									Política de privacidad
								</a>
							</li>
							<li>
								<a href="#" className="landing-footer-link">
									Términos de servicio
								</a>
							</li>
						</ul>
					</div>
				</div>

				<div className="landing-footer-bottom">
					<p className="text-caption-muted">
						© {currentYear} PymeNet AI. Todos los derechos reservados.
					</p>
					<p className="text-caption-muted">
						Hecho con ♥ para las pymes peruanas
					</p>
				</div>
			</div>
		</footer>
	);
}
