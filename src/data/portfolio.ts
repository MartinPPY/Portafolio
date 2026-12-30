import type { ImageMetadata } from "astro";
import duocUcLogo from "../assets/badges/duoc-uc.webp";
import awsCloudBadge from "../assets/badges/aws-cloud-practitioner.png";
import awsAiBadge from "../assets/badges/aws-ai-practitioner.png";
import certiprofGaipcBadge from "../assets/badges/certiprof-gaipc.png";
import certiprofCapcBadge from "../assets/badges/certiprof-capc.png";

export type Locale = "es" | "en";

export interface ExperienceItem {
	role: string;
	company: string;
	location: string;
	period: string;
	summary: string;
	stack: string[];
}

export interface ProjectItem {
	name: string;
	category: string;
	summary: string;
	stack: string[];
	repoUrl: string;
	demoUrl?: string;
	featured?: boolean;
}

export interface TechGroup {
	name: string;
	icon: string;
	items: string[];
}

export interface EducationItem {
	title: string;
	institution: string;
	period: string;
	type: string;
	credentialId?: string;
	image?: ImageMetadata;
	imageAlt?: string;
}

export interface PortfolioContent {
	meta: {
		title: string;
		description: string;
	};
	profile: {
		name: string;
		role: string;
		email: string;
		githubUrl: string;
		linkedinUrl: string;
	};
	nav: {
		about: string;
		experience: string;
		projects: string;
		technologies: string;
		education: string;
		contact: string;
		themeToggle: string;
		langSwitchLabel: string;
		menuToggle: string;
	};
	hero: {
		title: string;
		subtitle: string;
		ctaPrimary: string;
		ctaSecondary: string;
	};
	about: {
		title: string;
		paragraphs: string[];
		highlights: { label: string; value: string }[];
	};
	experience: {
		title: string;
		items: ExperienceItem[];
	};
	projects: {
		title: string;
		featuredLabel: string;
		repoLabel: string;
		demoLabel: string;
		items: ProjectItem[];
	};
	technologies: {
		title: string;
		groups: TechGroup[];
	};
	education: {
		title: string;
		items: EducationItem[];
	};
	contact: {
		title: string;
		subtitle: string;
		directTitle: string;
		copyEmailLabel: string;
		copyGithubLabel: string;
		copyLinkedinLabel: string;
		copiedEmailFeedback: string;
		copiedGithubFeedback: string;
		copiedLinkedinFeedback: string;
		form: {
			nameLabel: string;
			namePlaceholder: string;
			emailLabel: string;
			emailPlaceholder: string;
			messageLabel: string;
			messagePlaceholder: string;
			submitLabel: string;
			errorEmpty: string;
			successMessage: string;
		};
	};
	footer: {
		copyright: string;
	};
}

const sharedProfile = {
	name: "Martin Romero",
	email: "contacto@martin-romero.cl",
	githubUrl: "https://github.com/MartinPPY",
	linkedinUrl: "https://linkedin.com/in/martin-developer",
};

export const portfolio: Record<Locale, PortfolioContent> = {
	es: {
		meta: {
			title: "Martin Romero | Desarrollo de software y DevOps",
			description:
				"Portafolio profesional de Martin Romero: desarrollo de software, DevOps e infraestructura.",
		},
		profile: {
			...sharedProfile,
			role: "Desarrollo de software y DevOps",
		},
		nav: {
			about: "Sobre mí",
			experience: "Experiencia",
			projects: "Proyectos",
			technologies: "Tecnologías",
			education: "Formación",
			contact: "Contacto",
			themeToggle: "Cambiar tema claro u oscuro",
			langSwitchLabel: "EN",
			menuToggle: "Abrir o cerrar navegación",
		},
		hero: {
			title: "Desarrollo software y opero infraestructura en producción.",
			subtitle:
				"Soy Martin Romero. Construyo aplicaciones web y APIs, y mantengo sus despliegues con Docker, Kubernetes y pipelines de CI/CD según sea necesario.",
			ctaPrimary: "Contactar",
			ctaSecondary: "Ver proyectos",
		},
		about: {
			title: "Sobre mí",
			paragraphs: [
				"Empecé construyendo aplicaciones web y servicios backend, y pasé a responsabilizarme también de cómo ese código llega y se mantiene en producción.",
				"Trabajo con Astro y TypeScript en frontend, Python y Go en backend, y Terraform, Docker y Kubernetes para infraestructura reproducible.",
			],
			highlights: [
				{ label: "Enfoque", value: "Desarrollo web, APIs e infraestructura" },
				{ label: "Stack diario", value: "Astro, TypeScript, Python, Docker, Kubernetes" },
				{ label: "Modalidad", value: "Remoto / Híbrido" },
			],
		},
		experience: {
			title: "Experiencia",
			items: [
				{
					role: "Senior DevOps & Platform Engineer",
					company: "Empresa ejemplo 1",
					location: "Remoto",
					period: "2022 - Actualidad",
					summary:
						"Mantengo la plataforma interna para 6 equipos sobre Google Kubernetes Engine. Automaticé despliegues GitOps con ArgoCD y reduje incidentes en producción en un 42%.",
					stack: ["Kubernetes", "Terraform", "ArgoCD", "Prometheus"],
				},
				{
					role: "Full-Stack Developer & Cloud Engineer",
					company: "Empresa ejemplo 2",
					location: "Ciudad de México",
					period: "2019 - 2022",
					summary:
						"Desarrollé APIs REST y GraphQL en Python con FastAPI y sitios estáticos con Astro y TypeScript. Migré servicios monolíticos a contenedores Docker con GitHub Actions.",
					stack: ["Python", "Astro", "Docker", "GitHub Actions"],
				},
				{
					role: "Backend & Linux Systems Developer",
					company: "Empresa ejemplo 3",
					location: "Guadalajara",
					period: "2017 - 2019",
					summary:
						"Automaticé el aprovisionamiento de servidores Linux con Ansible, escribí scripts de respaldo y administré bases de datos PostgreSQL.",
					stack: ["Linux", "Ansible", "PostgreSQL"],
				},
			],
		},
		projects: {
			title: "Proyectos",
			featuredLabel: "Destacado",
			repoLabel: "Código",
			demoLabel: "Demo",
			items: [
				{
					name: "Proyecto principal 1",
					category: "DevOps",
					summary:
						"Tablero de observabilidad y sincronización para clústeres Kubernetes que integra alertas de Prometheus y despliegues de ArgoCD.",
					stack: ["Kubernetes", "Go", "ArgoCD", "Prometheus"],
					repoUrl: "https://github.com/MartinPPY",
					featured: true,
				},
				{
					name: "Proyecto 2",
					category: "Desarrollo",
					summary:
						"Sitio estático en Astro para documentación técnica de APIs y runbooks operativos con búsqueda local.",
					stack: ["Astro", "TypeScript", "Tailwind CSS"],
					repoUrl: "https://github.com/MartinPPY",
				},
				{
					name: "Proyecto 3",
					category: "Infraestructura",
					summary:
						"Módulos Terraform con pruebas automatizadas para desplegar redes VPC, clústeres GKE y bases PostgreSQL.",
					stack: ["Terraform", "GCP", "AWS"],
					repoUrl: "https://github.com/MartinPPY",
				},
				{
					name: "Proyecto 4",
					category: "Backend",
					summary:
						"CLI en Python que valida contratos OpenAPI y genera imágenes Docker multi-etapa para CI/CD.",
					stack: ["Python", "FastAPI", "Docker"],
					repoUrl: "https://github.com/MartinPPY",
				},
			],
		},
		technologies: {
			title: "Tecnologías",
			groups: [
				{
					name: "Frontend",
					icon: "lucide:layout-template",
					items: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React", "Astro"],
				},
				{
					name: "Backend y datos",
					icon: "lucide:server",
					items: [
						"Python",
						"PHP",
						"Java",
						"Node.js",
						"Express.js",
						"Spring Boot",
						"FastAPI",
						"Django",
						"Flask",
						"PostgreSQL",
						"MySQL",
						"Oracle",
						"PL/SQL",
						"Redis",
					],
				},
				{
					name: "Contenedores y nube",
					icon: "lucide:cloud",
					items: [
						"Docker",
						"Docker Swarm",
						"Terraform",
						"Kubernetes",
						"Linux",
						"GCP",
						"AWS",
						"Azure",
					],
				},
				{
					name: "CI/CD y observabilidad",
					icon: "lucide:activity",
					items: ["GitHub Actions", "GitLab CI/CD", "Loki", "Prometheus", "Grafana"],
				},
			],
		},
		education: {
			title: "Estudios y certificaciones",
			items: [
				{
					title: "Ingeniería en Informática",
					institution: "Instituto Profesional Duoc UC",
					period: "2026 - Actualidad",
					type: "En curso",
					image: duocUcLogo,
					imageAlt: "Logo de Duoc UC",
				},
				{
					title: "AWS Certified Cloud Practitioner",
					institution: "Amazon Web Services",
					period: "20 nov 2026",
					type: "Certificación",
					image: awsCloudBadge,
					imageAlt: "Badge AWS Certified Cloud Practitioner",
				},
				{
					title: "AWS Certified AI Practitioner",
					institution: "Amazon Web Services",
					period: "28 ago 2026",
					type: "Certificación",
					image: awsAiBadge,
					imageAlt: "Badge AWS Certified AI Practitioner",
				},
				{
					title: "Generative AI Professional Certification (GAIPC)",
					institution: "CertiProf",
					period: "2 feb 2026",
					type: "Certificación",
					image: certiprofGaipcBadge,
					imageAlt: "Badge CertiProf Generative AI Professional Certification",
				},
				{
					title: "Cybersecurity Awareness Professional Certification (CAPC)",
					institution: "CertiProf",
					period: "2 feb 2026",
					type: "Certificación",
					image: certiprofCapcBadge,
					imageAlt: "Badge CertiProf Cybersecurity Awareness Professional Certification",
				},
				{
					title: "Analista Programador Computacional",
					institution: "Instituto Profesional Duoc UC",
					period: "2023 - 2025",
					type: "Título",
					image: duocUcLogo,
					imageAlt: "Logo de Duoc UC",
				},
			],
		},
		contact: {
			title: "Contacto",
			subtitle:
				"Si necesitas apoyo en desarrollo web, automatización o infraestructura, escríbeme por correo o mediante este formulario.",
			directTitle: "Canales directos",
			copyEmailLabel: "Copiar correo electrónico",
			copyGithubLabel: "Copiar enlace de GitHub",
			copyLinkedinLabel: "Copiar enlace de LinkedIn",
			copiedEmailFeedback: "Correo copiado al portapapeles.",
			copiedGithubFeedback: "Enlace de GitHub copiado al portapapeles.",
			copiedLinkedinFeedback: "Enlace de LinkedIn copiado al portapapeles.",
			form: {
				nameLabel: "Nombre",
				namePlaceholder: "Tu nombre o empresa",
				emailLabel: "Correo electrónico",
				emailPlaceholder: "tu@correo.com",
				messageLabel: "Mensaje",
				messagePlaceholder: "Cuéntame sobre el proyecto o rol...",
				submitLabel: "Enviar mensaje",
				errorEmpty: "Completa todos los campos antes de enviar.",
				successMessage: "Mensaje listo. Reemplaza este manejador con tu backend o servicio de correo.",
			},
		},
		footer: {
			copyright: "© 2026 Martin Romero",
		},
	},
	en: {
		meta: {
			title: "Martin Romero | Software Development & DevOps",
			description:
				"Professional portfolio of Martin Romero: software development, DevOps, and infrastructure.",
		},
		profile: {
			...sharedProfile,
			role: "Software Development & DevOps",
		},
		nav: {
			about: "About",
			experience: "Experience",
			projects: "Projects",
			technologies: "Technologies",
			education: "Education",
			contact: "Contact",
			themeToggle: "Toggle light or dark theme",
			langSwitchLabel: "ES",
			menuToggle: "Toggle navigation menu",
		},
		hero: {
			title: "I build software and operate production infrastructure.",
			subtitle:
				"I am Martin Romero. I build web applications and APIs, and maintain their deployments with Docker, Kubernetes, and CI/CD pipelines.",
			ctaPrimary: "Contact me",
			ctaSecondary: "View projects",
		},
		about: {
			title: "About",
			paragraphs: [
				"I started building web applications and backend services, then took ownership of how that code ships and runs in production.",
				"I work with Astro and TypeScript on the frontend, Python and Go on the backend, and Terraform, Docker, and Kubernetes for reproducible infrastructure.",
			],
			highlights: [
				{ label: "Focus", value: "Web development, APIs, and infrastructure" },
				{ label: "Daily stack", value: "Astro, TypeScript, Python, Docker, Kubernetes" },
				{ label: "Availability", value: "Remote / Hybrid" },
			],
		},
		experience: {
			title: "Experience",
			items: [
				{
					role: "Senior DevOps & Platform Engineer",
					company: "Example Company 1",
					location: "Remote",
					period: "2022 - Present",
					summary:
						"Maintain the internal platform for 6 teams on Google Kubernetes Engine. Automated GitOps deployments with ArgoCD and reduced production incidents by 42%.",
					stack: ["Kubernetes", "Terraform", "ArgoCD", "Prometheus"],
				},
				{
					role: "Full-Stack Developer & Cloud Engineer",
					company: "Example Company 2",
					location: "Mexico City",
					period: "2019 - 2022",
					summary:
						"Built REST and GraphQL APIs in Python with FastAPI and static portals with Astro and TypeScript. Migrated monolithic services to Docker containers with GitHub Actions.",
					stack: ["Python", "Astro", "Docker", "GitHub Actions"],
				},
				{
					role: "Backend & Linux Systems Developer",
					company: "Example Company 3",
					location: "Guadalajara",
					period: "2017 - 2019",
					summary:
						"Automated Linux server provisioning with Ansible, wrote backup scripts, and maintained PostgreSQL databases.",
					stack: ["Linux", "Ansible", "PostgreSQL"],
				},
			],
		},
		projects: {
			title: "Projects",
			featuredLabel: "Featured",
			repoLabel: "Code",
			demoLabel: "Demo",
			items: [
				{
					name: "Featured Project 1",
					category: "DevOps",
					summary:
						"Observability and sync dashboard for Kubernetes clusters combining Prometheus alerts with ArgoCD deployments.",
					stack: ["Kubernetes", "Go", "ArgoCD", "Prometheus"],
					repoUrl: "https://github.com/MartinPPY",
					featured: true,
				},
				{
					name: "Project 2",
					category: "Development",
					summary:
						"Static Astro template for API documentation and SRE runbooks with local search.",
					stack: ["Astro", "TypeScript", "Tailwind CSS"],
					repoUrl: "https://github.com/MartinPPY",
				},
				{
					name: "Project 3",
					category: "Infrastructure",
					summary:
						"Tested Terraform modules for provisioning VPC networks, GKE clusters, and PostgreSQL databases.",
					stack: ["Terraform", "GCP", "AWS"],
					repoUrl: "https://github.com/MartinPPY",
				},
				{
					name: "Project 4",
					category: "Backend",
					summary:
						"Python CLI that audits OpenAPI contracts and builds multi-stage Docker images for CI/CD.",
					stack: ["Python", "FastAPI", "Docker"],
					repoUrl: "https://github.com/MartinPPY",
				},
			],
		},
		technologies: {
			title: "Technologies",
			groups: [
				{
					name: "Frontend",
					icon: "lucide:layout-template",
					items: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React", "Astro"],
				},
				{
					name: "Backend and data",
					icon: "lucide:server",
					items: [
						"Python",
						"PHP",
						"Java",
						"Node.js",
						"Express.js",
						"Spring Boot",
						"FastAPI",
						"Django",
						"Flask",
						"PostgreSQL",
						"MySQL",
						"Oracle",
						"PL/SQL",
						"Redis",
					],
				},
				{
					name: "Containers and cloud",
					icon: "lucide:cloud",
					items: [
						"Docker",
						"Docker Swarm",
						"Terraform",
						"Kubernetes",
						"Linux",
						"GCP",
						"AWS",
						"Azure",
					],
				},
				{
					name: "CI/CD and observability",
					icon: "lucide:activity",
					items: ["GitHub Actions", "GitLab CI/CD", "Loki", "Prometheus", "Grafana"],
				},
			],
		},
		education: {
			title: "Education and certifications",
			items: [
				{
					title: "Computer Engineering",
					institution: "Instituto Profesional Duoc UC",
					period: "2026 - Present",
					type: "In progress",
					image: duocUcLogo,
					imageAlt: "Duoc UC logo",
				},
				{
					title: "AWS Certified Cloud Practitioner",
					institution: "Amazon Web Services",
					period: "Nov 20, 2026",
					type: "Certification",
					image: awsCloudBadge,
					imageAlt: "AWS Certified Cloud Practitioner badge",
				},
				{
					title: "AWS Certified AI Practitioner",
					institution: "Amazon Web Services",
					period: "Aug 28, 2026",
					type: "Certification",
					image: awsAiBadge,
					imageAlt: "AWS Certified AI Practitioner badge",
				},
				{
					title: "Generative AI Professional Certification (GAIPC)",
					institution: "CertiProf",
					period: "Feb 2, 2026",
					type: "Certification",
					image: certiprofGaipcBadge,
					imageAlt: "CertiProf Generative AI Professional Certification badge",
				},
				{
					title: "Cybersecurity Awareness Professional Certification (CAPC)",
					institution: "CertiProf",
					period: "Feb 2, 2026",
					type: "Certification",
					image: certiprofCapcBadge,
					imageAlt: "CertiProf Cybersecurity Awareness Professional Certification badge",
				},
				{
					title: "Computer Programming Analyst",
					institution: "Instituto Profesional Duoc UC",
					period: "2023 - 2025",
					type: "Degree",
					image: duocUcLogo,
					imageAlt: "Duoc UC logo",
				},
			],
		},
		contact: {
			title: "Contact",
			subtitle:
				"If you need help with web development, automation, or infrastructure, reach out by email or use the form below.",
			directTitle: "Direct channels",
			copyEmailLabel: "Copy email address",
			copyGithubLabel: "Copy GitHub link",
			copyLinkedinLabel: "Copy LinkedIn link",
			copiedEmailFeedback: "Email copied to clipboard.",
			copiedGithubFeedback: "GitHub link copied to clipboard.",
			copiedLinkedinFeedback: "LinkedIn link copied to clipboard.",
			form: {
				nameLabel: "Name",
				namePlaceholder: "Your name or company",
				emailLabel: "Email",
				emailPlaceholder: "you@email.com",
				messageLabel: "Message",
				messagePlaceholder: "Tell me about the project or role...",
				submitLabel: "Send message",
				errorEmpty: "Complete all fields before sending.",
				successMessage: "Message ready. Wire this handler to your backend or mail service.",
			},
		},
		footer: {
			copyright: "© 2026 Martin Romero",
		},
	},
};
