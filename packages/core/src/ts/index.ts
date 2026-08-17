import { initAll, registerComponent, destroyAll } from './utils/auto-init.js';
import { createAccordion } from './components/accordion.js';
import { createCarousel } from './components/carousel.js';
import { createDialog } from './components/dialog.js';
import { createDropdown } from './components/dropdown.js';
import { createMobileNavigation } from './components/mobile-navigation.js';
import { createTabs } from './components/tabs.js';
import { createToast } from './components/toast.js';
import { createTooltip } from './components/tooltip.js';
import { createDisclosureMenu } from './components/disclosure-menu.js';
import { createTagDismiss } from './components/tag-dismiss.js';
import { createSortableTable } from './components/sortable-table.js';
import { createReveal } from './components/reveal.js';
import { createMegaMenu } from './components/mega-menu.js';
import { createServicesFinder } from './components/services.js';
import { createPlaylist } from './components/playlist.js';
import {
  createSpotlight,
  createPartners,
  createRibbon,
  createCompare,
  createTrace,
} from './components/patterns.js';

export { createAccordion, Accordion } from './components/accordion.js';
export { createCarousel, Carousel } from './components/carousel.js';
export { createDialog, Dialog } from './components/dialog.js';
export { createDropdown, Dropdown } from './components/dropdown.js';
export { createMobileNavigation, MobileNavigation } from './components/mobile-navigation.js';
export { createTabs, Tabs } from './components/tabs.js';
export { createToast, Toast, showToast } from './components/toast.js';
export { createTooltip, Tooltip } from './components/tooltip.js';
export { createDisclosureMenu, DisclosureMenu } from './components/disclosure-menu.js';
export { createTagDismiss, TagDismiss } from './components/tag-dismiss.js';
export { createSortableTable, SortableTable } from './components/sortable-table.js';
export { createReveal, Reveal } from './components/reveal.js';
export { createMegaMenu, MegaMenu } from './components/mega-menu.js';
export {
  createServicesFinder,
  ServicesFinder,
  CivicServices,
  createCivicServices,
} from './components/services.js';
export { createPlaylist, Playlist } from './components/playlist.js';
export {
  createSpotlight,
  Spotlight,
  createPartners,
  Partners,
  createRibbon,
  Ribbon,
  createCompare,
  Compare,
  createTrace,
  Trace,
  civicMotionOff,
  finePointer,
  readRibbonDismissed,
  writeRibbonDismissed,
} from './components/patterns.js';
export {
  fetchYouTubePlaylist,
  fetchPlaylistItemPages,
  fetchVideoDurations,
  normalizePlaylistFeed,
  mergePlaylistPages,
  formatIsoDuration,
  formatVideoCount,
  embedUrl,
  watchUrl,
  thumbnailUrl,
} from './playlist-feed.js';
export type { PlaylistFeed, PlaylistItem } from './playlist-feed.js';
export { createFocusTrap, getFocusableElements } from './utils/focus-trap-lite.js';
export { prefersReducedMotion, onReducedMotionChange, motionSafeDuration } from './utils/prefers-reduced-motion.js';
export { initAll, destroyAll, registerComponent, dispatchRivEvent } from './utils/auto-init.js';

registerComponent('data-riv-accordion', createAccordion);
registerComponent('data-riv-carousel', createCarousel);
registerComponent('data-riv-dialog', createDialog);
registerComponent('data-riv-dropdown', createDropdown);
registerComponent('data-riv-mobile-nav', createMobileNavigation);
registerComponent('data-riv-tabs', createTabs);
registerComponent('data-riv-toast-region', createToast);
registerComponent('data-riv-tooltip', createTooltip);
registerComponent('data-riv-disclosure-menu', createDisclosureMenu);
registerComponent('data-riv-tags', createTagDismiss);
registerComponent('data-riv-sortable-table', createSortableTable);
registerComponent('data-riv-reveal', createReveal);
registerComponent('data-riv-mega-menu', createMegaMenu);
registerComponent('data-riv-services', createServicesFinder);
registerComponent('data-riv-playlist', createPlaylist);
registerComponent('data-riv-spotlight', createSpotlight);
registerComponent('data-riv-partners', createPartners);
registerComponent('data-riv-ribbon', createRibbon);
registerComponent('data-riv-compare', createCompare);
registerComponent('data-riv-trace', createTrace);

export function init(options: { root?: ParentNode } = {}): void {
  initAll(options.root ?? document);
}

export function destroy(options: { root?: ParentNode } = {}): void {
  destroyAll(options.root ?? document);
}

if (typeof document !== 'undefined') {
  const auto = () => init();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', auto);
  } else {
    auto();
  }
}
