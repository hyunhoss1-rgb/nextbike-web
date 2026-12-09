const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.join(__dirname, '..');

function loadTsModule(relative, extraRequire = () => { throw new Error('unexpected'); }) {
  const filename = path.join(root, relative);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  const ctx = {
    module: mod,
    exports: mod.exports,
    Response,
    Headers,
    Date,
    Intl,
    require(name) {
      if (name.startsWith('@/')) {
        const target = path.join('src', name.slice(2)) + (name.endsWith('.ts') ? '' : '.ts');
        return loadTsModule(target, extraRequire);
      }
      if (name.startsWith('.')) {
        const resolved = path.relative(root, path.resolve(path.dirname(filename), name));
        return loadTsModule(resolved.endsWith('.ts') ? resolved : resolved + '.ts', extraRequire);
      }
      return extraRequire(name);
    },
  };
  vm.runInNewContext(compiled, ctx, { filename });
  return mod.exports;
}

test('proxy Option A allows search engines & AI citation bots while blocking training/spy scrapers', () => {
  class MockNextResponse {
    constructor(body, init = {}) {
      this.body = body;
      this.status = init.status || 200;
      this.headers = init.headers || {};
    }
    static next() {
      return { status: 200, next: true };
    }
  }

  const { proxy } = loadTsModule('src/proxy.ts', (name) => {
    if (name === 'next/server') return { NextResponse: MockNextResponse };
    throw new Error(`Unexpected dep: ${name}`);
  });

  const makeReq = (ua) => ({
    headers: { get: (k) => (k.toLowerCase() === 'user-agent' ? ua : null) },
  });

  const mustAllow = [
    'Mozilla/5.0 (compatible; Yeti/1.1; +https://naver.me/spd)',
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GoogleOther)',
    'Mozilla/5.0 (compatible; Google-Extended)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0)',
    'Mozilla/5.0 (compatible; bingbot/2.0)',
  ];
  for (const ua of mustAllow) {
    const res = proxy(makeReq(ua));
    assert.equal(res.status, 200, `Expected 200 for allowed bot: ${ua}`);
  }

  const mustBlock = [
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0)',
    'CCBot/2.0',
    'Mozilla/5.0 (compatible; AhrefsBot/7.0)',
    'Mozilla/5.0 (compatible; SemrushBot/7~bl)',
    'curl/8.5.0',
    'HeadlessChrome/120.0.0.0',
    'Playwright/1.40',
  ];
  for (const ua of mustBlock) {
    const res = proxy(makeReq(ua));
    assert.equal(res.status, 403, `Expected 403 for blocked bot: ${ua}`);
  }
});

test('robots.ts allows AI citation bots & /llms.txt while disallowing training/spy bots', () => {
  const robotsMod = loadTsModule('src/app/robots.ts');
  const config = robotsMod.default();
  const findRule = (ua) => config.rules.find((r) => r.userAgent === ua);

  for (const ua of ['Yeti', 'Googlebot', 'GoogleOther', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot']) {
    const rule = findRule(ua);
    assert.ok(rule, `Missing robots rule for ${ua}`);
    assert.ok(Array.isArray(rule.allow) && rule.allow.includes('/llms.txt'), `${ua} must allow /llms.txt`);
    assert.ok(rule.allow.includes('/rss.xml'), `${ua} must allow /rss.xml`);
  }

  for (const ua of ['GPTBot', 'ClaudeBot', 'CCBot', 'AhrefsBot', 'SemrushBot']) {
    const rule = findRule(ua);
    assert.ok(rule, `Missing disallow rule for ${ua}`);
    assert.ok(Array.isArray(rule.disallow) && rule.disallow.includes('/'), `${ua} must be disallowed`);
  }
});

test('/llms.txt route returns valid UTF-8 plain text with canonical hubs and zero forbidden terms', async () => {
  const llmsMod = loadTsModule('src/app/llms.txt/route.ts');
  const res = llmsMod.GET();
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') || '', /text\/plain/i);
  const text = await res.text();
  assert.match(text, /넥스트바이크/);
  assert.match(text, /010-4895-2487/);
  assert.match(text, /\/price/);
  assert.match(text, /\/models\/brand\/honda/);
  assert.match(text, /\/sitemap\.xml/);
  assert.match(text, /\/rss\.xml/);
  assert.doesNotMatch(text, /압류|침수|\bsym\b|킴코|kymco|존테스|zontes|전기\s*오토바이|리스\s*승계/i);
});
