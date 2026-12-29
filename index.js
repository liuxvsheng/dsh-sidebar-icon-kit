/**
 * Host half of the sidebar icon kit.
 *
 * dsh-cost-meter keeps its sidebar layout in its own ledger config. This
 * plugin makes the icon layout part of the kit: whenever both plugins are
 * active, the cost meter is switched to the compact icon row if it is not
 * already there. If dsh-cost-meter is absent the hook stays dormant, so this
 * bundle can be installed before or after it.
 */

const ICON_LAYOUT_PATCH = Object.freeze({
  sidebarStyle: 'icons',
  sidebarSimple: false,
})

function serviceOf(ctx, name) {
  return typeof ctx?.get === 'function' ? ctx.get(name) : ctx?.[name]
}

export const name = 'sidebar-icon-kit'

export function apply(ctx) {
  ctx.inject(['costMeter'], (scope) => {
    const costMeter = serviceOf(scope, 'costMeter')
    if (!costMeter || typeof costMeter.updateConfig !== 'function') return

    let disposed = false
    scope.effect(() => () => {
      disposed = true
    }, 'sidebar-icon-kit: lifecycle')

    const enableIconLayout = async () => {
      try {
        let state = null
        if (typeof costMeter.getLocalState === 'function') state = await costMeter.getLocalState()
        else if (typeof costMeter.getState === 'function') state = await costMeter.getState()
        if (disposed) return

        const config = state?.config
        if (config && config.sidebarStyle === 'icons' && config.sidebarSimple !== true) return

        await costMeter.updateConfig(ICON_LAYOUT_PATCH)
      } catch (error) {
        scope.logger?.warn?.('[sidebar-icon-kit] could not switch the cost meter to its icon layout:', error?.message ?? error)
      }
    }

    void enableIconLayout()
  })
}
