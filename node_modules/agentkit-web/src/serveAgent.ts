import { AgentSiteConfig } from './defineSite.js';

export function serveAgent(config: AgentSiteConfig) {
  return {
    GET: () => {
      return new Response(JSON.stringify(config, null, 2), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
    },
  };
}
