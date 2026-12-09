// Unified configuration for SEAL Mexico AutoBot (Ireland & United Kingdom)

export interface DestinationRoute {
  destination: string;
  loginUrl: string;
  centers: readonly string[];
  visaCategories: readonly string[];
}

export const config = {
  botName: "SEAL Mexico",
  country: "Mexico",
  provider: "SEAL",
  defaultDestination: "Ireland",
  routes: {
    ireland: {
      destination: "Ireland",
      loginUrl: "https://www.sealinternacional.com/irlanda",
      centers: ["Monterrey"],
      visaCategories: [
        "English Language Programs (Summer, Annual, University)",
      ],
    },
    uk: {
      destination: "United Kingdom",
      loginUrl: "https://www.sealinternacional.com/reino-unido",
      centers: ["Monterrey", "San Nicolas"],
      visaCategories: [
        "Academic Summer",
        "English + Culture",
        "University Preparation",
      ],
    },
  },
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type DestinationKey = keyof typeof config.routes;
export type RouteConfig = typeof config;

export function getDestinationRoute(dest?: string): DestinationRoute {
  const key = (dest || config.defaultDestination).toLowerCase() as DestinationKey;
  return config.routes[key] ?? config.routes.ireland;
}
