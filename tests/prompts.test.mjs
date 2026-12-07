import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getProjectPrompt, PROJECT_PROMPTS } from '../assets/prompts.mjs';

test('every project in data/projects.json has a non-empty generic generation prompt', async () => {
  const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));
  assert.ok(projects.length > 0);
  for (const project of projects) {
    const prompt = getProjectPrompt(project);
    assert.equal(typeof prompt, 'string', `${project.id}: prompt must be a string`);
    assert.ok(prompt.trim().length >= 80, `${project.id}: prompt is unexpectedly short`);
    assert.equal(PROJECT_PROMPTS[project.id], prompt, `${project.id}: PROJECT_PROMPTS must match getProjectPrompt`);
    assert.equal(project.id in PROJECT_PROMPTS, true, `${project.id}: should exist in PROJECT_PROMPTS`);
  }
});

test('all tactile-kit and ui-kit demos wire up their kit prompts script and daily-widgets has prompt drawer', async () => {
  const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));

  for (const project of projects) {
    const html = await readFile(new URL(`../${project.url}`, import.meta.url), 'utf8');
    if (project.id.startsWith('tactile-')) {
      assert.match(html, /\.\.\/tactile-kit\/prompts\.js/, `${project.id}: must load tactile-kit/prompts.js`);
      assert.ok(globalThis.CommaKit?.getComponentPrompt(project.id), `${project.id}: CommaKit.getComponentPrompt must return prompt`);
    } else if (project.id.startsWith('bridge-')) {
      assert.match(html, /\.\.\/bridge-kit\/prompts\.js/, `${project.id}: must load bridge-kit/prompts.js`);
      assert.ok(globalThis.BridgeKit?.getComponentPrompt(project.id), `${project.id}: BridgeKit.getComponentPrompt must return prompt`);
    } else if (project.url.includes('/component.html') || html.includes('../ui-kit/showcase.js')) {
      assert.match(html, /\.\.\/ui-kit\/prompts\.js/, `${project.id}: must load ui-kit/prompts.js`);
    }
  }

  const dailyHtml = await readFile(new URL('../demos/daily-widgets/index.html', import.meta.url), 'utf8');
  assert.match(dailyHtml, /\.\/prompt\.js/, 'daily-widgets must load ./prompt.js');
  assert.match(dailyHtml, /id="btn-prompt"/, 'daily-widgets must include prompt toggle button');
  assert.match(dailyHtml, /id="bar-drawer"/, 'daily-widgets must include prompt drawer');
});

test('generic prompts omit specific demo content, brands, and hardcoded sample data', async () => {
  const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));
  const forbidden = [
    /comma\.surf/i,
    /Paviljong/i,
    /48,?210/,
    /¥\s*684/,
    /¥\s*912/,
    /¥\s*2,?299/,
    /12\s*月\s*6\s*日/,
    /妈妈生日/,
    /杭州余杭/,
    /Deepseek-v4-1-flash/i,
    /Claude-haiku-5\.5/i,
    /Gemini 4 Hydrogen/i,
    /GPT-6\.2-sol/i,
    /Pelicans-fable/i,
    /bridge\.surf/i,
    /\bSlack\b/i,
    /\biMessage\b/i,
    /\bTelegram\b/i,
    /\bWhatsApp\b/i,
    /\bDiscord\b/i,
    /\bTransformer\b/i,
  ];
  for (const project of projects) {
    const prompt = getProjectPrompt(project);
    for (const pattern of forbidden) {
      assert.doesNotMatch(prompt, pattern, `${project.id}: prompt must not contain specific sample content (${pattern})`);
    }
  }
});
