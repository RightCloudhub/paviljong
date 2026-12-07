(function (root) {
  'use strict';
  const kit = (root.BridgeKit = root.BridgeKit || {});

  function defineAllBridgeElements() {
    kit.defineBridgeHeaderElement?.();
    kit.defineBridgeHeroElement?.();
    kit.defineBridgeComputeElement?.();
    kit.defineBridgeChannelsElement?.();
    kit.defineBridgeExecutionElement?.();
    kit.defineBridgeMilestonesElement?.();
    kit.defineBridgeFooterElement?.();
  }

  kit.defineAllBridgeElements = defineAllBridgeElements;
})(typeof globalThis !== 'undefined' ? globalThis : window);
