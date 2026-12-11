import { describe, it, expect, beforeAll } from 'vitest';
import path from 'node:path';
import { SkillRegistry } from '../../src/registry/skills.js';

describe('SkillRegistry (TDD Red -> Green)', () => {
  const workspaceSkillsDir = path.resolve(process.cwd(), '.agents/skills');
  let registry: SkillRegistry;

  beforeAll(async () => {
    registry = new SkillRegistry(workspaceSkillsDir);
    await registry.initialize();
  });

  it('should successfully index all skills in the workspace', () => {
    const allSkills = registry.getAllSkills();
    expect(allSkills.length).toBeGreaterThanOrEqual(300);
  });

  it('should retrieve a specific skill by exact name with parsed frontmatter', () => {
    const tddSkill = registry.getSkill('test-driven-development');
    expect(tddSkill).toBeDefined();
    expect(tddSkill?.name).toBe('test-driven-development');
    expect(tddSkill?.description).toContain('test');
    expect(tddSkill?.path).toContain('test-driven-development');
  });

  it('should correctly detect UI/UX Pro Max skill and its data capabilities', () => {
    const uiSkill = registry.getSkill('ui-ux-pro-max');
    expect(uiSkill).toBeDefined();
    expect(uiSkill?.name).toBe('ui-ux-pro-max');
    expect(uiSkill?.hasReferences).toBe(true);
    expect(uiSkill?.hasScripts).toBe(true);
  });

  it('should correctly index new system design and web quality skills', () => {
    expect(registry.getSkill('system-design-architect')).toBeDefined();
    expect(registry.getSkill('load-testing-and-benchmarking')).toBeDefined();
    expect(registry.getSkill('resilience-and-fault-tolerance')).toBeDefined();
    expect(registry.getSkill('distributed-database-scaling')).toBeDefined();
    expect(registry.getSkill('observability-and-profiling')).toBeDefined();
    expect(registry.getSkill('web-quality-audit')).toBeDefined();
    expect(registry.getSkill('core-web-vitals')).toBeDefined();
    expect(registry.getSkill('ai-database-and-sql-intelligence')).toBeDefined();
    expect(registry.getSkill('high-throughput-message-queues')).toBeDefined();
    expect(registry.getSkill('redis-caching')).toBeDefined();
    expect(registry.getSkill('cloud-infrastructure-governance')).toBeDefined();
    expect(registry.getSkill('network-security-mesh')).toBeDefined();
    expect(registry.getSkill('production-process-management')).toBeDefined();
    expect(registry.getSkill('network-transport-and-edge')).toBeDefined();
    expect(registry.getSkill('cloud-native-iac-and-delivery')).toBeDefined();
    expect(registry.getSkill('sre-incidents-and-postmortems')).toBeDefined();
    expect(registry.getSkill('impeccable-craft')).toBeDefined();
    expect(registry.getSkill('modern-web-platform')).toBeDefined();
    expect(registry.getSkill('humanizer')).toBeDefined();
    expect(registry.getSkill('domain-system-benchmarks')).toBeDefined();
    expect(registry.getSkill('motion-doctrine')).toBeDefined();
    expect(registry.getSkill('cut-the-curve')).toBeDefined();
    expect(registry.getSkill('seam-craft')).toBeDefined();
    expect(registry.getSkill('captions-overlay')).toBeDefined();
    expect(registry.getSkill('oversized-cursor')).toBeDefined();
    expect(registry.getSkill('reverse-any-video')).toBeDefined();
    expect(registry.getSkill('style-sampling')).toBeDefined();
    expect(registry.getSkill('slideshow')).toBeDefined();
  });

  it('should search skills by keyword across name and description', () => {
    const searchResults = registry.search('video');
    expect(searchResults.length).toBeGreaterThan(0);
    expect(searchResults.some((s) => s.name.includes('video'))).toBe(true);
  });

  it('should return undefined for non-existent skill without throwing', () => {
    const nonExistent = registry.getSkill('non-existent-skill-xyz');
    expect(nonExistent).toBeUndefined();
  });
});
