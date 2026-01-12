import { defineSite, serveAgent } from './index.js';
const siteConfig = defineSite({
    name: 'My Agent Friendly Site',
    description: 'A site that is friendly to AI agents',
    routes: [
        {
            path: '/search',
            name: 'Search',
            description: 'Search the site content',
            params: { q: 'Search query' }
        }
    ]
});
const handler = serveAgent(siteConfig);
const response = handler.GET();
console.log('Response Status:', response.status);
response.text().then((text) => {
    console.log('Response Body:', text);
});
