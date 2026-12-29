window.__ModuleLoader__.load({
  id: 'dsh-sidebar-icon-kit',
  factory() {
    const STYLE_ATTR = 'data-dsh-sidebar-icon-kit'
    const CSS = `
/* 费用图标布局下，把展开侧栏底栏里的 iPhone 配对按钮并到费用图标同一行。 */
[data-slot="sidebar.footer.action"]:has(.cm-icons):has(.sd7VOG_trigger[data-wide="wide"]) {
  flex-wrap: nowrap !important;
  align-items: flex-start !important;
  column-gap: 6px !important;
}
[data-slot="sidebar.footer.action"]:has(.cm-icons) .cm-footer-stack:has(.cm-icons) {
  flex: 1 1 auto !important;
  width: auto !important;
  min-width: 0 !important;
}
[data-slot="sidebar.footer.action"]:has(.cm-icons) .sd7VOG_trigger[data-wide="wide"] {
  flex: 0 0 auto !important;
  margin-inline-start: 0 !important;
}
`

    return {
      apply(ctx) {
        ctx.effect(() => {
          for (const old of document.querySelectorAll(`style[${STYLE_ATTR}="styles"]`)) old.remove()
          const style = document.createElement('style')
          style.setAttribute(STYLE_ATTR, 'styles')
          style.textContent = CSS
          document.head.appendChild(style)
          return () => {
            style.remove()
          }
        }, 'sidebar-icon-kit: styles')
      },
    }
  },
})
