// site.js — data.js の内容から各ページの一覧・履歴・PREV/NEXT を自動生成します。
// 各ページの末尾で data.js → site.js の順に読み込んでください。
(function () {
  'use strict';

  const D = window.RAMOTION_DATA || { oneshots: [], exhibitions: [], notes: [] };
  const byNoDesc = (a, b) => b.no - a.no;
  const oneshots = (D.oneshots || []).slice().sort(byNoDesc);      // 新しい順
  const exhibitions = (D.exhibitions || []).slice().sort(byNoDesc); // 新しい順
  const notes = D.notes || [];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const meta = (p, upper) => esc(p.date + ' / ' + (upper ? p.operator.toUpperCase() : p.operator));

  // ---- TOP: ONE SHOT カルーセル（最新5本まで）----
  const track = $('car-track');
  if (track) {
    track.innerHTML = oneshots.slice(0, 5).map((p) =>
      '<a href="' + esc(p.file) + '" class="preview-item car-slide">' +
        '<div class="img-box"><img src="' + esc(p.thumb) + '" alt="' + esc(p.title) + '"></div>' +
        '<div class="item-info"><h3>' + esc(p.title) + '</h3><p>' + meta(p, true) + '</p></div>' +
      '</a>').join('');
  }

  // ---- TOP: EXHIBITION プレビュー ----
  const exGrid = $('exhibition-grid');
  if (exGrid) {
    exGrid.innerHTML = exhibitions.map((p) =>
      '<a href="' + esc(p.file) + '" class="preview-item">' +
        '<div class="img-box"><img src="' + esc(p.thumb) + '" alt="' + esc(p.title) + '"></div>' +
        '<div class="item-info"><h3>' + esc(p.title) + '</h3><p>' + meta(p, true) + '</p></div>' +
      '</a>').join('');
  }

  // ---- one shot.html: 年見出し付き一覧 ----
  const osList = $('oneshot-list');
  if (osList) {
    let html = '', year = null;
    oneshots.forEach((p) => {
      const y = p.date.slice(0, 4);
      if (y !== year) { html += '<h2 class="year-heading">' + esc(y) + '</h2>'; year = y; }
      html += '<a href="' + esc(p.file) + '" class="oneshot-item">' +
        '<span class="number">' + esc(p.no) + '</span>' +
        '<span class="title">' + esc(p.title) + '</span>' +
        '<span class="meta">' + meta(p) + '</span></a>';
    });
    osList.innerHTML = html;
  }

  // ---- exhibition.html: 一覧 ----
  const exList = $('exhibition-list');
  if (exList) {
    exList.innerHTML = exhibitions.map((p) =>
      '<a href="' + esc(p.file) + '" class="oneshot-item">' +
        '<span class="number">' + esc(p.no) + '</span>' +
        '<span class="title">' + esc(p.title) + '</span>' +
        '<span class="meta">' + meta(p) + '</span></a>').join('');
  }

  // ---- history.html: added の日付ごとに自動で履歴を生成 ----
  const histEl = $('history-list');
  if (histEl) {
    const events = [];
    oneshots.slice().reverse().forEach((p) => p.added && events.push({
      date: p.added,
      title: 'ONE SHOT #' + p.no + ' 追加',
      desc: '「' + esc(p.title) + '」(' + esc(p.date) + ') を公開しました。'
    }));
    exhibitions.slice().reverse().forEach((p) => p.added && events.push({
      date: p.added,
      title: 'Exhibition 追加',
      desc: 'Exhibition「<a href="' + esc(p.file) + '" style="color:#aaa; text-decoration:underline; text-underline-offset:3px;">' +
            esc(p.title) + '</a>」を公開しました。'
    }));
    notes.forEach((n) => events.push({ date: n.date, title: esc(n.title), desc: n.desc }));

    const groups = {};
    events.forEach((e) => { (groups[e.date] = groups[e.date] || []).push(e); });

    histEl.innerHTML = Object.keys(groups).sort().reverse().map((date) =>
      '<div class="history-item">' +
        '<span class="date">' + esc(date) + '</span>' +
        '<div class="event-title">' + groups[date].map((e) => e.title).join(' / ') + '</div>' +
        '<p class="event-desc">' + groups[date].map((e) => e.desc).join('<br>') + '</p>' +
      '</div>').join('');
  }

  // ---- post_XX.html: PREV / NEXT（PREV=ひとつ古い記事, NEXT=ひとつ新しい記事）----
  const nav = $('post-nav');
  if (nav) {
    const cur = decodeURIComponent(location.pathname.split('/').pop());
    const asc = oneshots.slice().reverse();
    const i = asc.findIndex((p) => p.file === cur);
    if (i >= 0) {
      const link = (p, label) => p
        ? '<a href="' + esc(p.file) + '" class="nav-link">' + label + '</a>'
        : '<span class="nav-link" style="opacity: 0.3;">' + label + '</span>';
      nav.innerHTML = link(asc[i - 1], 'PREV') + link(asc[i + 1], 'NEXT');
    }
  }
})();
