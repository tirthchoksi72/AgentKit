export interface AgentSiteRoute {
    path: string;
    name: string;
    description: string;
    params?: Record<string, string>;
}

export interface AgentSiteConfig {
    name: string;
    description: string;
    routes: AgentSiteRoute[];
    capabilities?: string[];
}

export function defineSite(config: AgentSiteConfig): AgentSiteConfig {
    return config;
}
