import type { APIRoute } from 'astro';

const ROBOTS = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

# 引用型爬虫
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Baiduspider
User-agent: Bytespider
User-agent: Sogou web spider
Allow: /

# 训练型爬虫（放行）
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: CCBot
Allow: /

Sitemap: 待确认
`;

export const GET: APIRoute = () => new Response(ROBOTS, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
