import type { WalnutContext, WalnutWebContext } from './walnut';

/** @walnut_method
 * name: Get Window and Tab Counts
 * description: Get the number of open windows and tab count per window, store window count in $[windowCount] and tab counts in $[tabCounts]
 * actionType: custom_get_tab_count
 * context: web
 * needsLocator: false
 * category: Navigation
 */
export async function getTabCount(ctx: WalnutWebContext) {
  // args[0] = "windowCount" (from $[windowCount])
  // args[1] = "tabCounts" (from $[tabCounts])

  const browser = ctx.page.context().browser();
  const contexts = browser.contexts(); // each context = one browser window

  const windowCount = contexts.length;
  ctx.log('Total windows: ' + windowCount);
  ctx.setVariable(ctx.args[0], String(windowCount));

  const tabCounts: Record<string, number> = {};
  for (let i = 0; i < contexts.length; i++) {
    const tabCount = contexts[i].pages().length;
    tabCounts['window_' + (i + 1)] = tabCount;
    ctx.log('Window ' + (i + 1) + ' → ' + tabCount + ' tab(s)');
  }

  ctx.setVariable(ctx.args[1], JSON.stringify(tabCounts));
}
