import { AgentSiteConfig } from './defineSite.js';
export declare function serveAgent(config: AgentSiteConfig): {
    GET: () => Response;
};
