import './icons.js';
import './prompts.js';
import '../tactile-live/component.js';
import '../tactile-more/component.js';
import '../tactile-week/component.js';
import '../tactile-both/component.js';
import '../tactile-cases/component.js';
import '../tactile-handoff/component.js';
import '../tactile-privacy/component.js';
import '../tactile-hero/component.js';
import '../tactile-faq/component.js';
import './index.js';

export const {
  COMPONENT_PROMPTS,
  getComponentPrompt,
  COMMA_SYMBOLS,
  LIVE_ICONS,
  ensureCommaSymbols,
  createDefaultLiveTasks,
  mountCommaLive,
  defineCommaLiveElement,
  mountCommaMore,
  defineCommaMoreElement,
  mountCommaWeek,
  defineCommaWeekElement,
  mountCommaBoth,
  defineCommaBothElement,
  mountCommaCases,
  defineCommaCasesElement,
  mountCommaJarvis,
  defineCommaJarvisElement,
  mountCommaYours,
  defineCommaYoursElement,
  mountCommaHero,
  defineCommaHeroElement,
  mountCommaFaq,
  defineCommaFaqElement,
  defineAllCommaElements,
} = globalThis.CommaKit;
