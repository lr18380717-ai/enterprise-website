import type { APIRoute } from 'astro';
import { LLMS_FR } from '../../data/content';

export const GET: APIRoute = () => new Response(LLMS_FR, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
