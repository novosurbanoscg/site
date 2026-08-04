const SITE_URL = import.meta.env.PUBLIC_SITE_URL || "https://novosurbanoscg.github.io/site/";

export const siteConfig = {
	title: "Novos Urbanos",
	author: "Jefferson Neves",
	url: SITE_URL,
	utm: {
		source: SITE_URL,
		medium: "referral",
		campaign: "navigation",
	},
	meta: {
		title: "Coletivo Cultural de de Cicloativistas Novos Urbanos",
		description:
			"Site do Coletivo Cultural de de Cicloativistas Novos Urbanos, um grupo de cicloativistas que promove a cultura da bicicleta e a mobilidade urbana sustentável.",
		keywords:
			"novos urbanos, campina grande, cicloativismo, mobilidade urbana, cultura da bicicleta, coletivo cultural, eventos de ciclismo, sustentabilidade urbana, transporte ativo, comunidade de ciclistas",
		twitterHandle: "",
	},
	social: {
		github: "https://github.com/novosurbanoscg/",
	},
};
