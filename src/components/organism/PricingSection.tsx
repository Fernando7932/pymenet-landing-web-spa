import { PricingCard } from '@/components/molecules/PricingCard';

const STARTER_FEATURES = [
	'1 Workspace',
	'Carga de archivos CSV/Excel',
	'50 consultas IA por mes',
	'Dashboard temporal (sin anclado)',
];

const GROWTH_FEATURES = [
	'1 Workspace',
	'Conexión a base de datos SQL',
	'Consultas IA ilimitadas',
	'Dashboards ilimitados con "Pin to Dashboard"',
	'Resumen Ejecutivo generado por IA',
	'Exportación a PDF',
];

const ENTERPRISE_FEATURES = [
	'Todo lo incluido en Growth',
	'Múltiples Workspaces (uno por cliente)',
	'Desde S/ 39 por workspace adicional',
	'Compartir dashboards (enlace solo lectura)',
	'Branding en reportes',
	'Gestión de usuarios del equipo',
];

export function PricingSection() {
	return (
		<section id="planes" className="landing-section">
			<div className="landing-section-container">
				<div className="landing-section-header">
					<p className="landing-section-eyebrow">Planes y precios</p>
					<h2 className="landing-section-title">
						Elige el plan ideal para tu negocio
					</h2>
					<p className="landing-section-subtitle">
						Sin contratos a largo plazo. Cancela cuando quieras. Todos los
						planes incluyen soporte por correo.
					</p>
				</div>

				<div className="landing-pricing-grid">
					<PricingCard
						name="Starter"
						price="S/ 30"
						features={STARTER_FEATURES}
					/>

					<PricingCard
						name="Growth"
						price="S/ 120"
						features={GROWTH_FEATURES}
						recommended
						badge="Más popular"
					/>

					<PricingCard
						name="Enterprise"
						price="S/ 210"
						description="Para agencias y consultoras con múltiples clientes"
						features={ENTERPRISE_FEATURES}
					/>
				</div>
			</div>
		</section>
	);
}
