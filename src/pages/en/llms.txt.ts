import type { APIRoute } from 'astro';
import { LLMS_EN } from '../../data/content';

export const GET: APIRoute = () => new Response(LLMS_EN, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
