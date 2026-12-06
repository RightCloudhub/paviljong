(function (root) {
  'use strict';
  const kit = (root.CommaKit = root.CommaKit || {});

  function defineAllCommaElements() {
    kit.defineCommaLiveElement?.();
    kit.defineCommaMoreElement?.();
    kit.defineCommaWeekElement?.();
    kit.defineCommaBothElement?.();
    kit.defineCommaCasesElement?.();
    kit.defineCommaJarvisElement?.();
    kit.defineCommaYoursElement?.();
    kit.defineCommaHeroElement?.();
    kit.defineCommaFaqElement?.();
  }

  kit.defineAllCommaElements = defineAllCommaElements;
})(typeof globalThis !== 'undefined' ? globalThis : window);
