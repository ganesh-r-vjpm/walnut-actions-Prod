import type { WalnutContext, WalnutWebContext } from './walnut';

/** @walnut_method
 * name: Get Open Tab Count
 * description: Get the number of open browser tabs and store in $[tabCount]
 * actionType: custom_get_tab_count
 * context: web
 * needsLocator: false
 * category: Navigation
 */
export async function getTabCount(ctx: WalnutWebContext) {
  const count = await ctx.getTabCount();
  ctx.setVariable(ctx.args[0], String(count)); // args[0] = "tabCount" (from $[tabCount])
  ctx.log('Open tab count: ' + count);
}
