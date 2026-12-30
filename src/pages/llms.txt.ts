import type { APIRoute } from 'astro';
import { LLMS_ZH } from '../data/content';

export const GET: APIRoute = () => new Response(LLMS_ZH, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
