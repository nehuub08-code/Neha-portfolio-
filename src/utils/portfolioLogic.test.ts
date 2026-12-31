import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialPortfolioData } from '../data/seed';
import {
  buildPublicAiContext,
  buildSearchIndex,
  deriveAssistantSources,
  extractHeadings,
  filterSearchItems,
  groupSkillsByCategory,
  sanitizeExternalUrl,
  validateContactForm,
} from './portfolioLogic';

test('extractHeadings ignores headings inside fenced code blocks', () => {
  const md = `# Title
## Section One
\`\`\`python
# Not a heading
\`\`\`
### Subsection`;
  const headings = extractHeadings(md);
  assert.deepEqual(
    headings.map((h) => ({ level: h.level, text: h.text })),
    [
      { level: 1, text: 'Title' },
      { level: 2, text: 'Section One' },
      { level: 3, text: 'Subsection' },
    ],
  );
});

test('buildSearchIndex excludes draft articles and indexes certificates', () => {
  const data = createInitialPortfolioData();
  data.articles.push({
    id: 'draft-1',
    slug: 'secret-draft',
    title: 'Unpublished Draft Secret',
    category: 'Notes',
    tags: [],
    status: 'Draft',
    readingTime: '1 min read',
    publishedAt: '2026-12-30',
    excerpt: 'Should never appear in public search',
    content: 'Private draft content',
  });

  const index = buildSearchIndex(data);
  const hits = filterSearchItems(index, 'Unpublished Draft Secret', 'All');
  assert.equal(hits.length, 0);

  const certHits = filterSearchItems(index, 'Kaggle', 'Certificates');
  assert.equal(certHits.length, 1);
  assert.equal(certHits[0].route, 'certificates');

  const fastapiHits = filterSearchItems(index, 'FastAPI', 'Knowledge');
  assert.equal(fastapiHits.length, 1);
  assert.equal(fastapiHits[0].route, 'article:art-2');
});

test('buildPublicAiContext includes Neha Borkar profile, certificates, and excludes drafts', () => {
  const data = createInitialPortfolioData();
  data.articles.push({
    id: 'draft-2',
    slug: 'private-draft',
    title: 'Draft Only Note',
    category: 'Notes',
    tags: [],
    status: 'Draft',
    readingTime: '1 min read',
    publishedAt: '2026-12-30',
    excerpt: 'Hidden',
    content: 'Hidden',
  });
  const ctx = buildPublicAiContext(data);
  assert.equal(ctx.profile.fullName, 'Neha Borkar');
  assert.equal(ctx.profile.cgpa, '9.27');
  assert.equal(ctx.certifications.length, 5);
  assert.equal(
    ctx.publishedArticles.some((a) => a.title === 'Draft Only Note'),
    false,
  );
});

test('validateContactForm enforces honeypot, email format, and min message length', () => {
  assert.equal(
    validateContactForm({
      name: 'Bot',
      email: 'bot@example.com',
      subject: 'Hi',
      message: 'Valid message text',
      website: 'spam.link',
    }).isSpam,
    true,
  );
  assert.equal(
    validateContactForm({
      name: 'Ada',
      email: 'not-an-email',
      subject: 'Hello',
      message: 'Long enough message',
    }).ok,
    false,
  );
  assert.equal(
    validateContactForm({
      name: 'Ada',
      email: 'ada@example.com',
      subject: 'Hello',
      message: 'Short',
    }).ok,
    false,
  );
  assert.equal(
    validateContactForm({
      name: 'Ada',
      email: 'ada@example.com',
      subject: 'Collaboration',
      message: 'Would love to collaborate on AgentOS.',
    }).ok,
    true,
  );
});

test('groupSkillsByCategory, deriveAssistantSources, and sanitizeExternalUrl work as expected', () => {
  const data = createInitialPortfolioData();
  const grouped = groupSkillsByCategory(data.skills);
  assert.equal(grouped['Programming'].length, 3);
  assert.equal(grouped['Frontend'].length, 3);
  assert.equal(grouped['AI/ML'].length, 3);

  const sources = deriveAssistantSources('Tell me about Kaggle certificates and upcoming LLM research');
  assert.ok(sources.some((s) => s.route === 'certificates'));
  assert.ok(sources.some((s) => s.route === 'building'));

  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeExternalUrl('https://github.com/nehuub08-code'), 'https://github.com/nehuub08-code');
});
