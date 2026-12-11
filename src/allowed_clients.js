export const allowed_clients = {
	mycupboard: {
		hostname: "https://mycupboard.utdallas.edu",
		redirectGetCallback: "https://mycupboard.utdallas.edu/api/public/auth/callback",
	},
	// ESA (github.com/UTDallasEPICS/e.s.a.), served on the teambuilder hostname for now
	esa: {
		hostname: "https://epics-teambuilder.utdallas.edu",
		redirectGetCallback: "https://epics-teambuilder.utdallas.edu/api/auth/utd-sso/callback",
	},
}
