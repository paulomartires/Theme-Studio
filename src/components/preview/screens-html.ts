export function getScreensHTML(): string {
  return `
<style>
/* ══════════════════════════════════════════════════════════════
   LAYOUT SCAFFOLDING ONLY.
   Every visible component (.header, .card, .btn, .table, .tag,
   .badge, .avatar, .pagination, .timeline-item, .progress-bar,
   .form-control, .radio-button, .search …) is styled by
   outsystems-ui.css via var(--token) — so token edits propagate
   through the real OutSystems cascade. The rules below only handle
   the desktop app shell, page grids and show/hide. No OS component
   is restyled here.
═══════════════════════════════════════════════════════════════ */
body { padding: 0 !important; margin: 0 !important; overflow: hidden !important; background: var(--color-background-body) !important; }
/* font-family inherits from body so the injected typeface rules (body {…}) take effect */
#preview-root { height: 100vh; display: flex; flex-direction: column; overflow: hidden; font-family: inherit; font-size: var(--font-size-s); color: var(--color-neutral-10); }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── App header (OS .header / .header-top) — shell only lays out the row ── */
.header { flex-shrink: 0; z-index: 10; }
/* header-top height comes from OS; horizontal padding + gap via OS utility classes in markup */
.header-top { display: flex; align-items: center; }
.header-logo { display: flex; align-items: center; gap: var(--space-xs); }
.header-logo .app-logo {
  width: 24px; height: 24px; border-radius: var(--border-radius-circle);
  background: var(--color-primary); color: var(--color-neutral-0);
  font-size: 10px; font-weight: var(--font-bold);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.header-logo .application-name { font-size: var(--font-size-s); font-weight: var(--font-bold); color: var(--color-neutral-9); }
.header-logo .app-sub { font-size: var(--font-size-s); color: var(--color-neutral-7); margin-left: 2px; }
.header-navigation { display: flex; align-items: stretch; height: 100%; flex: 1; }
.nav-link {
  display: flex; align-items: center; height: var(--header-size);
  color: var(--color-neutral-7); font-size: var(--font-size-s);
  border-bottom: 2px solid transparent; cursor: pointer; white-space: nowrap;
}
.nav-link:hover { color: var(--color-neutral-9); }
.nav-link.is-active { border-bottom-color: var(--color-primary); color: var(--color-neutral-9); font-weight: var(--font-semi-bold); }
.header-user { display: flex; align-items: center; gap: 6px; color: var(--color-neutral-9); font-size: var(--font-size-s); cursor: pointer; }

/* ── Shell body: sidebar + main ── */
.shell { display: flex; flex: 1; min-height: 0; overflow: hidden; }
.aside-navigation {
  width: var(--side-menu-size);
  background: var(--color-neutral-0);
  border-right: var(--border-size-s) solid var(--color-neutral-3);
  padding: var(--space-base) 0; flex-shrink: 0; overflow-y: auto;
}
.aside-navigation .menu-label {
  padding: var(--space-xs) var(--space-base); font-size: var(--font-size-label); font-weight: var(--font-semi-bold);
  letter-spacing: .06em; text-transform: uppercase; color: var(--color-neutral-6); margin-bottom: var(--space-xs);
}
/* .list / .list-item are real OS classes; token-driven padding keeps menu density */
.aside-navigation .list-item { display: flex; align-items: center; gap: var(--space-s); cursor: pointer; padding: var(--space-s) var(--space-base); border-bottom: none; color: var(--color-neutral-7); }
.aside-navigation .list-item:hover { background: var(--color-neutral-2); color: var(--color-neutral-9); }
.aside-navigation .list-item.list-item-selected { color: var(--color-primary); font-weight: var(--font-semi-bold); box-shadow: inset 3px 0 0 var(--color-primary); background: var(--color-primary-selected); }
.menu-icon { width: 18px; text-align: center; flex-shrink: 0; }

/* .main horizontal/vertical padding via .padding-l in markup */
.main { flex: 1; overflow-y: auto; min-width: 0; }

/* ── Page visibility ── */
.page { display: none; }
.page.active { display: block; }

/* ── Page header (spacing via OS utility classes in markup) ── */
.page-header { display: flex; align-items: flex-start; justify-content: space-between; }
.page-title { font-size: var(--font-size-h4); font-weight: var(--font-bold); color: var(--color-neutral-10); line-height: 1.2; }
.page-subtitle { font-size: var(--font-size-xs); color: var(--color-neutral-6); margin-top: var(--space-xs); }
.page-actions { display: flex; align-items: center; }
.breadcrumb { font-size: var(--font-size-xs); color: var(--color-neutral-6); margin-bottom: var(--space-xs); }
.breadcrumb a { color: var(--color-primary); cursor: pointer; }

/* ── Grids: structure only; gap + margins are OS utility classes in markup ── */
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); }
.quick-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
.charts-grid { display: grid; grid-template-columns: 2fr 1fr; }
.detail-grid { display: grid; grid-template-columns: 1fr 1fr; }

/* ── In-card typography (content, not component chrome) ── */
.stat-icon { width: 36px; height: 36px; border-radius: var(--border-radius-circle); background: var(--color-primary-selected); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
.stat-label { font-size: var(--font-size-xs); color: var(--color-neutral-6); font-weight: var(--font-semi-bold); text-transform: uppercase; letter-spacing: .05em; }
.stat-value { font-size: var(--font-size-h2); font-weight: var(--font-bold); color: var(--color-neutral-10); margin: 4px 0; }
.stat-delta { font-size: var(--font-size-xs); }
.stat-delta.up { color: var(--color-success); }
.stat-delta.down { color: var(--color-error); }
.quick-title { font-weight: var(--font-semi-bold); color: var(--color-neutral-9); }
.quick-sub { font-size: var(--font-size-xs); color: var(--color-neutral-6); margin-top: 4px; }
.quick-link { margin-top: 12px; color: var(--color-primary); font-size: var(--font-size-xs); font-weight: var(--font-semi-bold); }
.quick-icon { color: var(--color-primary); margin-bottom: 12px; }
.chart-title { font-size: var(--font-size-s); font-weight: var(--font-semi-bold); color: var(--color-neutral-9); margin-bottom: 4px; }
.chart-sub { font-size: var(--font-size-xs); color: var(--color-neutral-6); margin-bottom: 16px; }
.chart-wrap { position: relative; height: 200px; }
.chart-line-wrap { position: relative; height: 120px; margin-top: var(--space-s); }

/* ── Filter bar (gap + margin via OS utility classes) ── */
.filter-bar { display: flex; align-items: center; }
.filter-bar .search { flex: 1; max-width: 320px; }

/* ── Table helpers (structure only; .table styles from OS) ── */
.user-cell { display: flex; align-items: center; gap: var(--space-s); }
.user-name { font-weight: var(--font-semi-bold); color: var(--color-neutral-9); font-size: var(--font-size-s); }
.user-email { font-size: var(--font-size-xs); color: var(--color-neutral-6); }
.td-muted { color: var(--color-neutral-6); font-size: var(--font-size-xs); }

/* ── Detail cards content ── */
.detail-hero-inner { display: flex; align-items: center; gap: var(--space-l); }
.detail-name { font-size: var(--font-size-h4); font-weight: var(--font-bold); color: var(--color-neutral-10); }
.detail-sub { font-size: var(--font-size-s); color: var(--color-neutral-6); margin-top: var(--space-xs); display: flex; gap: var(--space-m); flex-wrap: wrap; align-items: center; }
.detail-sub span { display: flex; align-items: center; gap: var(--space-xs); }
.detail-actions { display: flex; margin-left: auto; }
.card-subhead { font-size: var(--font-size-xs); font-weight: var(--font-semi-bold); color: var(--color-neutral-7); text-transform: uppercase; letter-spacing: .05em; margin-bottom: 12px; }
.field { margin-bottom: 12px; }
.field:last-child { margin-bottom: 0; }
.field-label { font-size: var(--font-size-label); font-weight: var(--font-semi-bold); color: var(--color-neutral-6); text-transform: uppercase; letter-spacing: .05em; margin-bottom: 2px; }
.field-value { font-size: var(--font-size-s); color: var(--color-neutral-9); }
.field-value.highlight { color: var(--color-primary); font-weight: var(--font-semi-bold); }

/* ── Timeline (OS .timeline-* ; wrapper adds the connector line) ── */
.timeline { list-style: none; }
.timeline .timeline-item { padding-bottom: 20px; }
.timeline .timeline-item:last-child { padding-bottom: 0; }
.timeline .timeline-icon { flex-shrink: 0; }
.timeline .timeline-icon-line { width: 2px; flex: 1; background: var(--color-neutral-3); margin: 2px 0; }
.timeline .timeline-content { flex: 1; padding-top: 1px; }
.timeline-ttitle { font-size: var(--font-size-xs); font-weight: var(--font-semi-bold); color: var(--color-neutral-9); }
.timeline-meta { font-size: var(--font-size-xs); color: var(--color-neutral-6); margin-top: 2px; }
.timeline-body { font-size: var(--font-size-xs); color: var(--color-neutral-7); margin-top: 4px; background: var(--color-neutral-1); border-radius: var(--border-radius-soft); padding: 8px; }

/* ── Progress wrapper ── */
.progress-bar { height: 8px; border-radius: 999px; margin-top: 6px; }
.progress-bar .progress { height: 100%; border-radius: 999px; display: block; }

/* ── Form layout (gap via OS utility classes in markup) ── */
.form-grid { display: grid; grid-template-columns: 1fr 1fr; }
.form-grid.full { grid-template-columns: 1fr; }
.form-group { display: flex; flex-direction: column; gap: var(--space-xs); }
.form-group.span-2 { grid-column: span 2; }
.form-label { font-size: var(--font-size-xs); font-weight: var(--font-semi-bold); color: var(--color-neutral-8); }
.form-label .req { color: var(--color-error); margin-left: 2px; }
.form-hint { font-size: var(--font-size-xs); color: var(--color-neutral-6); }
.form-hint.error { color: var(--color-error); }
.form-section-title { font-size: var(--font-size-s); font-weight: var(--font-semi-bold); color: var(--color-neutral-9); padding-bottom: var(--space-s); border-bottom: var(--border-size-s) solid var(--color-neutral-3); margin-bottom: var(--space-base); margin-top: var(--space-l); }
.form-section-title:first-child { margin-top: 0; }
.radio-group { display: flex; flex-wrap: wrap; }
.radio-item { display: flex; align-items: center; gap: var(--space-xs); cursor: pointer; font-size: var(--font-size-s); color: var(--color-neutral-8); }
.radio-item input { accent-color: var(--color-primary); width: 16px; height: 16px; }
.tag-group { display: flex; flex-wrap: wrap; }
.tag-select { cursor: pointer; opacity: .5; }
.tag-select.selected { opacity: 1; }
/* form-actions: gap + padding-top + margin-top come from OS utility classes; only the divider stays here */
.form-actions { display: flex; justify-content: flex-end; border-top: var(--border-size-s) solid var(--color-neutral-3); }
</style>

<!-- ── Inline SVG icons ── -->
<svg style="display:none" xmlns="http://www.w3.org/2000/svg">
  <symbol id="ic-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></symbol>
  <symbol id="ic-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3.5"/><path d="M1 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/><path d="M16 3.1a3.5 3.5 0 0 1 0 6.8" stroke-opacity=".6"/><path d="M22 21c0-4.4-3.6-8-8-8" stroke-opacity=".6"/></symbol>
  <symbol id="ic-buildings" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="12" height="16"/><rect x="14" y="11" width="8" height="11"/><path d="M6 10h4M6 14h4M6 18h4M17 15h2M17 19h2"/></symbol>
  <symbol id="ic-edit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12l4 4v3"/><line x1="7" y1="10" x2="14" y2="10"/><line x1="7" y1="14" x2="11" y2="14"/><path d="M18 14l2 2-5 5h-2v-2l5-5z"/></symbol>
  <symbol id="ic-trend-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></symbol>
  <symbol id="ic-trend-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></symbol>
  <symbol id="ic-target" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></symbol>
  <symbol id="ic-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></symbol>
  <symbol id="ic-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="7.5"/><line x1="16.5" y1="16.5" x2="22" y2="22"/></symbol>
  <symbol id="ic-download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13M6 11l6 6 6-6"/><path d="M3 21h18"/></symbol>
  <symbol id="ic-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/></symbol>
  <symbol id="ic-arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="20" y2="12"/><polyline points="14 6 20 12 14 18"/></symbol>
  <symbol id="ic-caret-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></symbol>
  <symbol id="ic-map-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></symbol>
  <symbol id="ic-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></symbol>
  <symbol id="ic-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.19l3-.01a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6.09 6.26l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>
  <symbol id="ic-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/></symbol>
  <symbol id="ic-warn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></symbol>
  <symbol id="ic-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></symbol>
  <symbol id="ic-briefcase" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="12" x2="22" y2="12"/></symbol>
  <symbol id="ic-dollar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></symbol>
</svg>

<!-- ══════════════════════════════════════════════════
     APP SHELL — OS .header + .aside-navigation
═══════════════════════════════════════════════════ -->
<header class="header">
  <div class="header-top padding-left-m padding-right-m gap-m">
    <div class="header-logo">
      <div class="app-logo">OS</div>
      <span class="application-name">outsystems</span>
      <span class="app-sub">· UI</span>
    </div>
    <nav class="header-navigation gap-m">
      <span class="nav-link is-active" data-page="dashboard">Dashboard</span>
      <span class="nav-link" data-page="customers">Customers</span>
      <span class="nav-link" data-page="detail">Customer Detail</span>
      <span class="nav-link" data-page="form">New Record</span>
    </nav>
    <div class="header-user">
      <span>João Arruda</span>
      <svg width="14" height="14"><use href="#ic-caret-down"/></svg>
    </div>
  </div>
</header>

<div class="shell">
  <!-- Sidebar (OS .aside-navigation + .list/.list-item) -->
  <aside class="aside-navigation">
    <div class="menu-label">Main</div>
    <ul class="list">
      <li class="list-item list-item-selected" data-page="dashboard">
        <svg class="menu-icon" width="18" height="18"><use href="#ic-grid"/></svg> Dashboard
      </li>
      <li class="list-item" data-page="customers">
        <svg class="menu-icon" width="18" height="18"><use href="#ic-users"/></svg> Customers
      </li>
      <li class="list-item" data-page="detail">
        <svg class="menu-icon" width="18" height="18"><use href="#ic-buildings"/></svg> Customer Detail
      </li>
      <li class="list-item" data-page="form">
        <svg class="menu-icon" width="18" height="18"><use href="#ic-edit"/></svg> New Record
      </li>
    </ul>
    <div class="menu-label margin-top-base">Reports</div>
    <ul class="list">
      <li class="list-item"><svg class="menu-icon" width="18" height="18"><use href="#ic-trend-up"/></svg> Sales</li>
      <li class="list-item"><svg class="menu-icon" width="18" height="18"><use href="#ic-target"/></svg> Goals</li>
    </ul>
    <div class="menu-label margin-top-base">System</div>
    <ul class="list">
      <li class="list-item"><svg class="menu-icon" width="18" height="18"><use href="#ic-gear"/></svg> Settings</li>
    </ul>
  </aside>

  <!-- Main content -->
  <main class="main padding-l">

    <!-- ══ PAGE: DASHBOARD ══ -->
    <div class="page active" id="page-dashboard">
      <!-- Stat cards (OS .card) -->
      <div class="stat-grid gap-m margin-bottom-l">
        <div class="card">
          <div class="stat-icon"><svg width="16" height="16"><use href="#ic-briefcase"/></svg></div>
          <div class="stat-label">Active Contracts</div>
          <div class="stat-value">1,248</div>
          <div class="stat-delta up"><svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-trend-up"/></svg> 12% this month</div>
        </div>
        <div class="card">
          <div class="stat-icon"><svg width="16" height="16"><use href="#ic-dollar"/></svg></div>
          <div class="stat-label">Revenue (MTD)</div>
          <div class="stat-value">€84k</div>
          <div class="stat-delta up"><svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-trend-up"/></svg> 8% vs last month</div>
        </div>
        <div class="card">
          <div class="stat-icon"><svg width="16" height="16"><use href="#ic-users"/></svg></div>
          <div class="stat-label">New Customers</div>
          <div class="stat-value">37</div>
          <div class="stat-delta down"><svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-trend-down"/></svg> 3% vs last month</div>
        </div>
        <div class="card">
          <div class="stat-icon"><svg width="16" height="16"><use href="#ic-target"/></svg></div>
          <div class="stat-label">Close Rate</div>
          <div class="stat-value">68%</div>
          <div class="stat-delta up"><svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-trend-up"/></svg> 5pp this quarter</div>
        </div>
      </div>

      <!-- Quick links (OS .card) -->
      <div class="quick-grid gap-m margin-bottom-m">
        <div class="card" style="cursor:pointer" onclick="sNav('customers')">
          <div class="quick-icon"><svg width="24" height="24"><use href="#ic-users"/></svg></div>
          <div class="quick-title">View Customers</div>
          <div class="quick-sub">Full list with filters and pagination</div>
          <div class="quick-link">Open <svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-arrow-right"/></svg></div>
        </div>
        <div class="card" style="cursor:pointer" onclick="sNav('detail')">
          <div class="quick-icon"><svg width="24" height="24"><use href="#ic-buildings"/></svg></div>
          <div class="quick-title">Customer Detail</div>
          <div class="quick-sub">Profile, contracts and timeline</div>
          <div class="quick-link">Open <svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-arrow-right"/></svg></div>
        </div>
        <div class="card" style="cursor:pointer" onclick="sNav('form')">
          <div class="quick-icon"><svg width="24" height="24"><use href="#ic-edit"/></svg></div>
          <div class="quick-title">New Record</div>
          <div class="quick-sub">Form with validation and varied field types</div>
          <div class="quick-link">Open <svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-arrow-right"/></svg></div>
        </div>
      </div>

      <!-- Charts (SVG — OS has no CSS chart component; kept custom) -->
      <div class="charts-grid gap-m">
        <div class="card">
          <div class="chart-title">Pipeline by Stage</div>
          <div class="chart-sub">Total value in €k by sales cycle stage</div>
          <div class="chart-wrap" id="s-chart-bar"></div>
        </div>
        <div class="card">
          <div class="chart-title">Clients by Segment</div>
          <div class="chart-sub">Current portfolio distribution</div>
          <div class="chart-wrap" id="s-chart-doughnut"></div>
        </div>
      </div>
      <div class="margin-top-m">
        <div class="card">
          <div class="chart-title">Monthly Revenue</div>
          <div class="chart-sub">12-month revenue trend in €k</div>
          <div class="chart-line-wrap" id="s-chart-line"></div>
        </div>
      </div>
    </div><!-- /dashboard -->

    <!-- ══ PAGE: CUSTOMERS ══ -->
    <div class="page" id="page-customers">
      <div class="page-header margin-bottom-l">
        <div>
          <div class="page-title">Customers</div>
          <div class="page-subtitle">1,248 records · Updated 2 min ago</div>
        </div>
        <div class="page-actions gap-s">
          <button class="btn"><svg width="14" height="14"><use href="#ic-download"/></svg>&nbsp;Export</button>
          <button class="btn">Filters</button>
          <button class="btn btn-primary" onclick="sNav('form')"><svg width="14" height="14"><use href="#ic-plus"/></svg>&nbsp;New Customer</button>
        </div>
      </div>
      <div class="filter-bar gap-s margin-bottom-base">
        <div class="search">
          <div class="input-with-icon">
            <span class="input-with-icon-content-icon"><svg width="14" height="14"><use href="#ic-search"/></svg></span>
            <input class="form-control input-with-icon-input" data-input type="text" placeholder="Search customers…">
          </div>
        </div>
        <span class="tag tag-small" style="background:var(--color-primary)">All</span>
        <span class="tag tag-small" style="background:var(--color-neutral-5)">Active</span>
        <span class="tag tag-small" style="background:var(--color-neutral-5)">Inactive</span>
        <span class="tag tag-small" style="background:var(--color-neutral-5)">In negotiation</span>
      </div>
      <table class="table">
        <thead><tr class="table-header">
          <th class="sortable sorted">Customer</th>
          <th class="sortable">Segment</th>
          <th class="sortable">Annual Value</th>
          <th>Status</th><th>Manager</th><th>Last Activity</th><th></th>
        </tr></thead>
        <tbody>
          <tr class="table-row table-row-selected">
            <td><div class="user-cell"><span class="avatar avatar-small" style="background:var(--color-primary)">TN</span><div><div class="user-name">Technovation Lda</div><div class="user-email">Lisboa · Portugal</div></div></div></td>
            <td><span class="badge badge-small" style="background:var(--color-info)">Enterprise</span></td><td>€120 000</td>
            <td><span class="badge badge-small" style="background:var(--color-success)">Active</span></td>
            <td class="td-muted">Ana Costa</td><td class="td-muted">Today, 2:32 PM</td>
            <td><button class="btn btn-small" onclick="sNav('detail')">View</button></td>
          </tr>
          <tr class="table-row">
            <td><div class="user-cell"><span class="avatar avatar-small" style="background:var(--color-teal)">MR</span><div><div class="user-name">Mercado Retail SA</div><div class="user-email">Porto · Portugal</div></div></div></td>
            <td><span class="badge badge-small" style="background:var(--color-neutral-6)">Mid-Market</span></td><td>€48 000</td>
            <td><span class="badge badge-small" style="background:var(--color-warning)">Renewing</span></td>
            <td class="td-muted">Pedro Neves</td><td class="td-muted">Yesterday, 9:15 AM</td>
            <td><button class="btn btn-small" onclick="sNav('detail')">View</button></td>
          </tr>
          <tr class="table-row">
            <td><div class="user-cell"><span class="avatar avatar-small" style="background:var(--color-green)">GS</span><div><div class="user-name">GreenSolutions SA</div><div class="user-email">Coimbra · Portugal</div></div></div></td>
            <td><span class="badge badge-small" style="background:var(--color-info)">Enterprise</span></td><td>€95 000</td>
            <td><span class="badge badge-small" style="background:var(--color-success)">Active</span></td>
            <td class="td-muted">Mariana Silva</td><td class="td-muted">May 19, 4:00 PM</td>
            <td><button class="btn btn-small" onclick="sNav('detail')">View</button></td>
          </tr>
          <tr class="table-row">
            <td><div class="user-cell"><span class="avatar avatar-small" style="background:var(--color-grape)">FI</span><div><div class="user-name">FinanceIQ</div><div class="user-email">Lisboa · Portugal</div></div></div></td>
            <td><span class="badge badge-small" style="background:var(--color-neutral-6)">SMB</span></td><td>€18 500</td>
            <td><span class="badge badge-small" style="background:var(--color-error)">Inactive</span></td>
            <td class="td-muted">João Ferreira</td><td class="td-muted">May 12, 11:45 AM</td>
            <td><button class="btn btn-small" onclick="sNav('detail')">View</button></td>
          </tr>
          <tr class="table-row">
            <td><div class="user-cell"><span class="avatar avatar-small" style="background:var(--color-cyan)">LP</span><div><div class="user-name">LogiPort Group</div><div class="user-email">Setúbal · Portugal</div></div></div></td>
            <td><span class="badge badge-small" style="background:var(--color-info)">Enterprise</span></td><td>€210 000</td>
            <td><span class="badge badge-small" style="background:var(--color-success)">Active</span></td>
            <td class="td-muted">Ana Costa</td><td class="td-muted">May 18, 8:30 AM</td>
            <td><button class="btn btn-small" onclick="sNav('detail')">View</button></td>
          </tr>
          <tr class="table-row">
            <td><div class="user-cell"><span class="avatar avatar-small" style="background:var(--color-orange)">NS</span><div><div class="user-name">NovaSaúde</div><div class="user-email">Braga · Portugal</div></div></div></td>
            <td><span class="badge badge-small" style="background:var(--color-neutral-6)">Mid-Market</span></td><td>€62 000</td>
            <td><span class="badge badge-small" style="background:var(--color-warning)">In negotiation</span></td>
            <td class="td-muted">Pedro Neves</td><td class="td-muted">May 17, 3:20 PM</td>
            <td><button class="btn btn-small" onclick="sNav('detail')">View</button></td>
          </tr>
        </tbody>
      </table>
      <div class="pagination">
        <span class="pagination-counter">Showing 1–6 of 1,248 results</span>
        <div>
          <button class="pagination-button" disabled>‹</button>
          <button class="pagination-button" style="background:var(--color-primary);color:var(--color-neutral-0);border-color:var(--color-primary)">1</button>
          <button class="pagination-button">2</button>
          <button class="pagination-button">3</button>
          <button class="pagination-button">…</button>
          <button class="pagination-button">208</button>
          <button class="pagination-button">›</button>
        </div>
      </div>
    </div><!-- /customers -->

    <!-- ══ PAGE: CUSTOMER DETAIL ══ -->
    <div class="page" id="page-detail">
      <div class="page-header margin-bottom-l">
        <div>
          <div class="breadcrumb"><a onclick="sNav('customers')">← Customers</a></div>
          <div class="page-title">Technovation Lda</div>
          <div class="page-subtitle">Enterprise Customer · Active since Jan 2021</div>
        </div>
        <div class="page-actions gap-s">
          <button class="btn"><svg width="14" height="14"><use href="#ic-download"/></svg>&nbsp;Export</button>
          <button class="btn">Edit</button>
          <button class="btn btn-primary"><svg width="14" height="14"><use href="#ic-plus"/></svg>&nbsp;New Opportunity</button>
        </div>
      </div>

      <div class="card margin-bottom-m">
        <div class="detail-hero-inner">
          <span class="avatar" style="width:72px;height:72px;font-size:var(--font-size-h4);background:var(--color-primary)">TN</span>
          <div>
            <div class="detail-name">Technovation Lda</div>
            <div class="detail-sub">
              <span><svg width="13" height="13"><use href="#ic-map-pin"/></svg> Lisboa, Portugal</span>
              <span><svg width="13" height="13"><use href="#ic-globe"/></svg> technovation.pt</span>
              <span><svg width="13" height="13"><use href="#ic-phone"/></svg> +351 21 000 0000</span>
              <span class="badge badge-small" style="background:var(--color-info)">Enterprise</span>
              <span class="badge badge-small" style="background:var(--color-success)">Active</span>
            </div>
          </div>
          <div class="detail-actions gap-s">
            <button class="btn"><svg width="14" height="14"><use href="#ic-chat"/></svg>&nbsp;Message</button>
            <button class="btn btn-primary"><svg width="14" height="14"><use href="#ic-calendar"/></svg>&nbsp;Schedule</button>
          </div>
        </div>
      </div>

      <div class="detail-grid gap-m">
        <div class="card">
          <div class="card-subhead">General Information</div>
          <div class="field"><div class="field-label">Tax ID</div><div class="field-value">PT 512 345 678</div></div>
          <div class="field"><div class="field-label">Industry</div><div class="field-value">Technology &amp; Software</div></div>
          <div class="field"><div class="field-label">Employees</div><div class="field-value">250–500</div></div>
          <div class="field"><div class="field-label">Account Manager</div><div class="field-value">Ana Costa</div></div>
          <div class="field"><div class="field-label">Start Date</div><div class="field-value">January 15, 2021</div></div>
        </div>
        <div class="card">
          <div class="card-subhead">Financial Summary</div>
          <div class="field"><div class="field-label">Annual Value (ARR)</div><div class="field-value highlight">€120,000</div></div>
          <div class="field"><div class="field-label">Next Renewal</div><div class="field-value">January 15, 2027</div></div>
          <div class="field"><div class="field-label">Overdue Payments</div><div class="field-value"><span class="badge badge-small" style="background:var(--color-success)">None</span></div></div>
          <div class="field">
            <div class="field-label">Goal Progress (YTD)</div>
            <div class="field-value" style="font-size:var(--font-size-xs);color:var(--color-neutral-7)">€87k of €120k</div>
            <div class="progress-bar"><span class="progress" style="width:72%"></span></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden">
          <div class="card-subhead" style="padding:var(--space-base) var(--space-base) 12px">Active Contracts</div>
          <table class="table" style="border:none;border-radius:0">
            <thead><tr class="table-header"><th>Product</th><th>Value</th><th>Status</th></tr></thead>
            <tbody>
              <tr class="table-row"><td>OutSystems ODC — Enterprise</td><td>€80,000</td><td><span class="badge badge-small" style="background:var(--color-success)">Active</span></td></tr>
              <tr class="table-row"><td>Premium Support</td><td>€24,000</td><td><span class="badge badge-small" style="background:var(--color-success)">Active</span></td></tr>
              <tr class="table-row"><td>Training Pack</td><td>€16,000</td><td><span class="badge badge-small" style="background:var(--color-warning)">Renewing</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="card-subhead">Recent Activity</div>
          <ul class="timeline">
            <li class="timeline-item">
              <div class="timeline-icon">
                <div class="timeline-icon-container" style="background:var(--color-primary)"><svg width="12" height="12"><use href="#ic-chat"/></svg></div>
                <div class="timeline-icon-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-ttitle">Quarterly review meeting</div>
                <div class="timeline-meta">Today · Ana Costa</div>
                <div class="timeline-body">Discussed expansion plans for 2026. Customer interested in increasing licences.</div>
              </div>
            </li>
            <li class="timeline-item">
              <div class="timeline-icon">
                <div class="timeline-icon-container" style="background:var(--color-success)"><svg width="12" height="12"><use href="#ic-dollar"/></svg></div>
                <div class="timeline-icon-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-ttitle">Payment received</div>
                <div class="timeline-meta">May 15 · System</div>
              </div>
            </li>
            <li class="timeline-item">
              <div class="timeline-icon">
                <div class="timeline-icon-container" style="background:var(--color-warning)"><svg width="12" height="12"><use href="#ic-warn"/></svg></div>
                <div class="timeline-icon-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-ttitle">Renewal alert sent</div>
                <div class="timeline-meta">May 10 · System</div>
                <div class="timeline-body">Automatic renewal reminder for Training Pack.</div>
              </div>
            </li>
            <li class="timeline-item">
              <div class="timeline-icon">
                <div class="timeline-icon-container" style="background:var(--color-neutral-5)"><svg width="12" height="12"><use href="#ic-calendar"/></svg></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-ttitle">Monthly check-in</div>
                <div class="timeline-meta">May 2 · Pedro Neves</div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div><!-- /detail -->

    <!-- ══ PAGE: NEW RECORD (FORM) ══ -->
    <div class="page" id="page-form">
      <div class="page-header margin-bottom-l">
        <div>
          <div class="breadcrumb"><a onclick="sNav('customers')">← Customers</a></div>
          <div class="page-title">New Customer</div>
          <div class="page-subtitle">Fill in the new customer's details</div>
        </div>
      </div>
      <div class="card" style="max-width:860px">
        <div class="form-section-title">Identification</div>
        <div class="form-grid gap-base">
          <div class="form-group">
            <label class="form-label">Company Name <span class="req">*</span></label>
            <input class="form-control" data-input type="text" placeholder="e.g. Technovation Ltd">
          </div>
          <div class="form-group">
            <label class="form-label">Tax ID</label>
            <input class="form-control" data-input type="text" placeholder="PT 512 345 678">
          </div>
          <div class="form-group">
            <label class="form-label">Website</label>
            <input class="form-control" data-input type="text" placeholder="https://company.com">
          </div>
          <div class="form-group">
            <label class="form-label">Industry <span class="req">*</span></label>
            <select class="form-control" data-input>
              <option value="">Select an industry…</option>
              <option>Technology &amp; Software</option>
              <option>Healthcare</option><option>Retail</option>
              <option>Logistics</option><option>Finance</option><option>Other</option>
            </select>
          </div>
        </div>
        <div class="form-section-title">Main Contact</div>
        <div class="form-grid gap-base">
          <div class="form-group">
            <label class="form-label">Name <span class="req">*</span></label>
            <input class="form-control" data-input type="text" placeholder="Contact name">
          </div>
          <div class="form-group">
            <label class="form-label">Role</label>
            <input class="form-control" data-input type="text" placeholder="e.g. CTO">
          </div>
          <div class="form-group">
            <label class="form-label">Email <span class="req">*</span></label>
            <input class="form-control" data-input type="email" placeholder="email@company.com" value="invalid-email" style="border-color:var(--color-error)">
            <span class="form-hint error"><svg width="12" height="12" style="vertical-align:-1px"><use href="#ic-warn"/></svg> Invalid email format</span>
          </div>
          <div class="form-group">
            <label class="form-label">Phone</label>
            <input class="form-control" data-input type="tel" placeholder="+1 555 000 0000">
          </div>
        </div>
        <div class="form-section-title">Classification</div>
        <div class="form-grid gap-base">
          <div class="form-group">
            <label class="form-label">Segment <span class="req">*</span></label>
            <div class="radio-group gap-base">
              <label class="radio-item"><input type="radio" name="seg" value="smb"> SMB</label>
              <label class="radio-item"><input type="radio" name="seg" value="mid" checked> Mid-Market</label>
              <label class="radio-item"><input type="radio" name="seg" value="ent"> Enterprise</label>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Company Size</label>
            <select class="form-control" data-input>
              <option>1–10 employees</option><option>11–50 employees</option>
              <option selected>51–250 employees</option>
              <option>250–500 employees</option><option>500+ employees</option>
            </select>
          </div>
          <div class="form-group span-2">
            <label class="form-label">Products of Interest</label>
            <div class="tag-group gap-xs">
              <span class="tag tag-small tag-select selected" style="background:var(--color-primary)" onclick="this.classList.toggle('selected')">OutSystems ODC</span>
              <span class="tag tag-small tag-select" style="background:var(--color-primary)" onclick="this.classList.toggle('selected')">OutSystems O11</span>
              <span class="tag tag-small tag-select selected" style="background:var(--color-primary)" onclick="this.classList.toggle('selected')">Premium Support</span>
              <span class="tag tag-small tag-select" style="background:var(--color-primary)" onclick="this.classList.toggle('selected')">Training</span>
              <span class="tag tag-small tag-select" style="background:var(--color-primary)" onclick="this.classList.toggle('selected')">Consulting</span>
            </div>
          </div>
        </div>
        <div class="form-section-title">Notes</div>
        <div class="form-grid full gap-base">
          <div class="form-group">
            <label class="form-label">Internal notes</label>
            <textarea class="form-control" data-textarea placeholder="Relevant context about the customer, lead source, history…"></textarea>
            <span class="form-hint">Visible to internal team only.</span>
          </div>
        </div>
        <div class="form-actions gap-s padding-top-m margin-top-l">
          <button class="btn" onclick="sNav('customers')">Cancel</button>
          <button class="btn">Save draft</button>
          <button class="btn btn-primary">Create Customer</button>
        </div>
      </div>
    </div><!-- /form -->

  </main>
</div><!-- /shell -->

<script>
(function() {
  // ── Navigation ──────────────────────────────────────────────
  function sNav(pageId) {
    document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
    var target = document.getElementById('page-' + pageId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link[data-page]').forEach(function(el) { el.classList.remove('is-active'); });
    var navItem = document.querySelector('.nav-link[data-page="' + pageId + '"]');
    if (navItem) navItem.classList.add('is-active');

    document.querySelectorAll('.aside-navigation .list-item[data-page]').forEach(function(el) { el.classList.remove('list-item-selected'); });
    var sbItem = document.querySelector('.aside-navigation .list-item[data-page="' + pageId + '"]');
    if (sbItem) sbItem.classList.add('list-item-selected');

    var main = document.querySelector('.main');
    if (main) main.scrollTop = 0;
  }
  window.sNav = sNav;

  document.querySelectorAll('[data-page]').forEach(function(el) {
    el.addEventListener('click', function() { sNav(this.dataset.page); });
  });

  // ── Color utils ─────────────────────────────────────────────
  function hexToHSL(hex) {
    hex = hex.trim();
    if (hex.length === 4) hex = '#' + hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];
    var r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255;
    var max=Math.max(r,g,b), min=Math.min(r,g,b), h=0, s=0, l=(max+min)/2;
    if (max!==min) {
      var d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
      if(max===r) h=((g-b)/d+(g<b?6:0))/6;
      else if(max===g) h=((b-r)/d+2)/6;
      else h=((r-g)/d+4)/6;
    }
    return { h:Math.round(h*360), s:Math.round(s*100), l:Math.round(l*100) };
  }
  function hslToHex(h,s,l) {
    s/=100; l/=100;
    var a=s*Math.min(l,1-l);
    var f=function(n){var k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(Math.min(k-3,9-k,1),-1))).toString(16).padStart(2,'0');};
    return '#'+f(0)+f(8)+f(4);
  }
  function hexToRgba(hex,alpha) {
    hex = hex.trim();
    if (hex.length === 4) hex = '#' + hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];
    return 'rgba('+parseInt(hex.slice(1,3),16)+','+parseInt(hex.slice(3,5),16)+','+parseInt(hex.slice(5,7),16)+','+alpha+')';
  }
  function buildMonoPalette(hex,count) {
    var hsl=hexToHSL(hex), sat=Math.max(45,Math.min(80,hsl.s)), result=[];
    for(var i=0;i<count;i++) result.push(hslToHex(hsl.h,sat,33+Math.round((32/Math.max(count-1,1))*i)));
    return result;
  }

  // ── SVG chart helpers ────────────────────────────────────────
  function svgEl(tag,attrs,text) {
    var el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(var k in attrs) el.setAttribute(k,attrs[k]);
    if(text!=null) el.textContent=text;
    return el;
  }
  function renderBar(id,labels,data,colors) {
    var c=document.getElementById(id); if(!c) return;
    var VW=c.clientWidth||420,VH=c.clientHeight||200,pL=38,pR=12,pT=14,pB=38,cW=VW-pL-pR,cH=VH-pT-pB;
    var max=Math.max.apply(null,data)*1.18, bw=(cW/labels.length)*0.55, gap=cW/labels.length;
    var svg=svgEl('svg',{viewBox:'0 0 '+VW+' '+VH,width:'100%',height:'100%'});
    for(var g=0;g<=4;g++){var gy=pT+cH-cH*g/4;svg.appendChild(svgEl('line',{x1:pL,y1:gy,x2:pL+cW,y2:gy,stroke:'var(--color-neutral-3)','stroke-width':'1'}));svg.appendChild(svgEl('text',{x:pL-4,y:gy+4,'text-anchor':'end','font-size':'10',fill:'var(--color-neutral-6)'},Math.round(max/4*g)));}
    data.forEach(function(v,i){var bh=(v/max)*cH,bx=pL+i*gap+(gap-bw)/2,by=pT+cH-bh;svg.appendChild(svgEl('rect',{x:bx,y:by,width:bw,height:bh,fill:colors[i%colors.length],rx:'3'}));svg.appendChild(svgEl('text',{x:bx+bw/2,y:pT+cH+16,'text-anchor':'middle','font-size':'10',fill:'var(--color-neutral-6)'},labels[i]));});
    c.innerHTML=''; c.appendChild(svg);
  }
  function renderDoughnut(id,labels,data,colors) {
    var c=document.getElementById(id); if(!c) return;
    var VW=c.clientWidth||280,VH=c.clientHeight||200,lH=44,cH=VH-lH,R=Math.min(VW,cH)/2-10;
    var cx=VW/2,cy=cH/2+2,innerR=R*0.55,total=data.reduce(function(a,b){return a+b;},0);
    var svg=svgEl('svg',{viewBox:'0 0 '+VW+' '+VH,width:'100%',height:'100%'});
    var startA=-Math.PI/2;
    data.forEach(function(v,i){
      var a=(v/total)*2*Math.PI,endA=startA+a;
      var x1=cx+R*Math.cos(startA),y1=cy+R*Math.sin(startA),x2=cx+R*Math.cos(endA),y2=cy+R*Math.sin(endA);
      var ix1=cx+innerR*Math.cos(endA),iy1=cy+innerR*Math.sin(endA),ix2=cx+innerR*Math.cos(startA),iy2=cy+innerR*Math.sin(startA);
      var lg=a>Math.PI?1:0;
      var d='M'+x1+' '+y1+' A'+R+' '+R+' 0 '+lg+' 1 '+x2+' '+y2+' L'+ix1+' '+iy1+' A'+innerR+' '+innerR+' 0 '+lg+' 0 '+ix2+' '+iy2+'Z';
      svg.appendChild(svgEl('path',{d:d,fill:colors[i%colors.length],stroke:'var(--color-neutral-0)','stroke-width':'2'}));
      startA=endA;
    });
    var liW=VW/labels.length;
    labels.forEach(function(lb,i){var lx=i*liW+liW/2;svg.appendChild(svgEl('circle',{cx:lx-18,cy:cH+lH/2,r:'5',fill:colors[i%colors.length]}));svg.appendChild(svgEl('text',{x:lx-10,y:cH+lH/2+4,'font-size':'10',fill:'var(--color-neutral-6)'},lb));});
    c.innerHTML=''; c.appendChild(svg);
  }
  function renderLine(id,labels,data,lineColor,fillColor) {
    var c=document.getElementById(id); if(!c) return;
    var VW=c.clientWidth||620,VH=c.clientHeight||120,pL=36,pR=10,pT=12,pB=26,cW=VW-pL-pR,cH=VH-pT-pB;
    var max=Math.max.apply(null,data)*1.15,min=Math.min.apply(null,data)*0.85,range=max-min;
    var svg=svgEl('svg',{viewBox:'0 0 '+VW+' '+VH,width:'100%',height:'100%'});
    for(var g=0;g<=4;g++){var gy=pT+cH-cH*g/4;svg.appendChild(svgEl('line',{x1:pL,y1:gy,x2:pL+cW,y2:gy,stroke:'var(--color-neutral-3)','stroke-width':'1'}));svg.appendChild(svgEl('text',{x:pL-4,y:gy+4,'text-anchor':'end','font-size':'9',fill:'var(--color-neutral-6)'},Math.round(min+range*g/4)));}
    var pts=data.map(function(v,i){return[pL+(i/(data.length-1))*cW,pT+cH-((v-min)/range)*cH];});
    var fillD='M'+pts[0][0]+' '+(pT+cH)+' '+pts.map(function(p){return 'L'+p[0]+' '+p[1];}).join(' ')+' L'+pts[pts.length-1][0]+' '+(pT+cH)+'Z';
    svg.appendChild(svgEl('path',{d:fillD,fill:fillColor,stroke:'none'}));
    var lineD='M'+pts.map(function(p){return p[0]+' '+p[1];}).join(' L');
    svg.appendChild(svgEl('path',{d:lineD,fill:'none',stroke:lineColor,'stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round'}));
    pts.forEach(function(p){svg.appendChild(svgEl('circle',{cx:p[0],cy:p[1],r:'3',fill:lineColor}));});
    labels.forEach(function(lb,i){if(i%2!==0)return;svg.appendChild(svgEl('text',{x:pL+(i/(labels.length-1))*cW,y:pT+cH+15,'text-anchor':'middle','font-size':'9',fill:'var(--color-neutral-6)'},lb));});
    c.innerHTML=''; c.appendChild(svg);
  }

  // ── Chart init ───────────────────────────────────────────────
  var _chartPrimary = '#1068eb';
  function initCharts() {
    var p = _chartPrimary;
    renderBar('s-chart-bar',['Prospecting','Qualify','Proposal','Negotiate','Closing'],[320,210,148,95,62],buildMonoPalette(p,5));
    renderDoughnut('s-chart-doughnut',['Enterprise','Mid-Market','SMB','Startup'],[38,27,22,13],buildMonoPalette(p,4));
    renderLine('s-chart-line',['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],[58,63,71,68,74,80,77,85,90,84,92,98],p,hexToRgba(p,0.10));
  }

  var _resizeT;
  window.addEventListener('resize',function(){clearTimeout(_resizeT);_resizeT=setTimeout(initCharts,150);});

  // ── Reactive: watch #overrides for token changes ─────────────
  function readPrimary() {
    return getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim();
  }
  var overridesEl = document.getElementById('overrides');
  if (overridesEl) {
    new MutationObserver(function() {
      var p = readPrimary();
      if (p && p !== _chartPrimary) { _chartPrimary = p; initCharts(); }
    }).observe(overridesEl, { childList: true, characterData: true, subtree: true });
  }

  _chartPrimary = readPrimary() || '#1068eb';
  initCharts();
})();
</script>
`
}
