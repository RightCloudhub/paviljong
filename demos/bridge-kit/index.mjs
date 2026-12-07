import './motion.js';
import './prompts.js';
import '../bridge-header/component.js';
import '../bridge-hero/component.js';
import '../bridge-compute/component.js';
import '../bridge-channels/component.js';
import '../bridge-execution/component.js';
import '../bridge-milestones/component.js';
import '../bridge-footer/component.js';
import './index.js';

export const {
  COMPONENT_PROMPTS,
  getComponentPrompt,
  clamp,
  lerp,
  easeInOutCubic,
  escapeHtml,
  nextUid,
  safeHref,
  validateWaitlistEmail,
  computeTopSinkFrame,
  ensureTopSinkFilters,
  attachTopSink,
  computeSectionTwoStageState,
  computeMilestoneCardTransform,
  BRIDGE_BRAND_MARK_SVG,
  BRIDGE_WORDMARK_SVG,
  createWaitlistFormHtml,
  bindWaitlistForm,
  mountBridgeHeader,
  defineBridgeHeaderElement,
  mountBridgeHero,
  defineBridgeHeroElement,
  mountBridgeCompute,
  defineBridgeComputeElement,
  mountBridgeChannels,
  defineBridgeChannelsElement,
  mountBridgeExecution,
  defineBridgeExecutionElement,
  mountBridgeMilestones,
  defineBridgeMilestonesElement,
  mountBridgeFooter,
  defineBridgeFooterElement,
  defineAllBridgeElements,
} = globalThis.BridgeKit;
