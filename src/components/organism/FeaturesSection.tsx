import {
	HiOutlineChartBar,
	HiOutlineChatAlt2,
	HiOutlineDocumentText,
	HiOutlineShieldCheck,
} from 'react-icons/hi';

import { FeatureCard } from '@/components/molecules/FeatureCard';

const FEATURES = [
	{
		icon: <HiOutlineChartBar className="text-3xl text-primary" />,
		title: 'Dashboards automáticos',
		description:
			'Genera visualizaciones interactivas de tus datos al instante. Ancla los más relevantes a tu dashboard permanente y compártelos con tu equipo.',
	},
	{
		icon: <HiOutlineChatAlt2 className="text-3xl text-primary" />,
		title: 'Consultas mediante IA',
		description:
			'Pregunta sobre tus datos en lenguaje natural. Nuestro agente de IA interpreta tus preguntas y entrega respuestas precisas con contexto de negocio.',
	},
	{
		icon: <HiOutlineDocumentText className="text-3xl text-primary" />,
		title: 'Importación CSV y Excel',
		description:
			'Sube tus archivos CSV o Excel directamente. PymeNet AI los procesa automáticamente y los deja listos para análisis en segundos.',
	},
	{
		icon: <HiOutlineShieldCheck className="text-3xl text-primary" />,
		title: 'Seguridad de la información',
		description:
			'Tu información está cifrada y aislada por workspace. Solo tú y tu equipo autorizado acceden a tus datos. Cumplimiento de estándares de seguridad empresarial.',
	},
];

export function FeaturesSection() {
	return (
		<section
			id="caracteristicas"
			className="landing-section landing-section-alt"
		>
			<div className="landing-section-container">
				<div className="landing-section-header">
					<p className="landing-section-eyebrow">Por qué elegirnos</p>
					<h2 className="landing-section-title">
						Todo lo que necesita tu pyme para analizar datos con IA
					</h2>
					<p className="landing-section-subtitle">
						Desde la importación hasta el análisis conversacional, PymeNet AI
						automatiza cada paso del flujo de inteligencia de negocio.
					</p>
				</div>

				<div className="landing-features-grid">
					{FEATURES.map((feature) => (
						<FeatureCard key={feature.title} {...feature} />
					))}
				</div>
			</div>
		</section>
	);
}
