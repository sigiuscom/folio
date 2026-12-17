import { describe, it, expect } from 'vitest';
import profileRaw from '../../public/profile.json?raw';
import llms from '../../public/llms.txt?raw';
import full from '../../public/llms-full.txt?raw';
import robots from '../../public/robots.txt?raw';
import indexHtml from '../../index.html?raw';

describe('Agent-facing site files', () => {
  it('exposes a valid structured profile', () => {
    const profile = JSON.parse(profileRaw);

    expect(profile.identity.name).toBe('Sergey Golubev');
    expect(profile.contact.email).toBe('sagolubev@outlook.com');
    expect(profile.expertise).toContain('AI Agents & Agent Platforms');
    expect(profile.ai.agentPlatforms.length).toBeGreaterThan(0);
    expect(profile.ai.inference.length).toBeGreaterThan(0);
    expect(profile.links.llmsTxt).toBe('https://sigius.com/llms.txt');
  });

  it('provides llms.txt and llms-full.txt with identity and AI focus', () => {
    expect(llms.startsWith('# Sergey Golubev')).toBe(true);
    expect(llms).toContain('> ');
    expect(llms).toContain('## Contact');
    expect(llms).toContain('https://sigius.com/profile.json');
    expect(full).toContain('## AI agents and agent platforms');
    expect(full).toContain('## Self-hosted LLM inference');
  });

  it('allows AI crawlers and points to the sitemap', () => {
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('User-agent: GPTBot');
    expect(robots).toContain('User-agent: ClaudeBot');
    expect(robots).toContain('Sitemap: https://sigius.com/sitemap.xml');
  });

  it('publishes JSON-LD and agent links in index.html', () => {
    expect(indexHtml).toContain('application/ld+json');
    expect(indexHtml).toContain('"@type": "Person"');
    expect(indexHtml).toContain('href="/llms.txt"');
    expect(indexHtml).toContain('href="/profile.json"');
    expect(indexHtml).toContain('rel="canonical" href="https://sigius.com/"');
    expect(indexHtml).toContain('<noscript>');
  });
});
