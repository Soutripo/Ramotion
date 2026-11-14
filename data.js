// ============================================================
//  RAMOTION サイトデータ
//  新しい記事を追加したら、ここに1行足すだけで以下が自動更新されます。
//    ・TOPページ（ONE SHOT カルーセル / EXHIBITION 一覧）
//    ・one shot.html / exhibition.html の一覧
//    ・history.html（更新履歴）
//    ・各 post_XX.html の PREV / NEXT
//
//  no       : 通し番号（大きいほど新しい）
//  file     : 記事ファイル名
//  title    : タイトル
//  date     : 撮影日
//  operator : 事業者名（TOPでは自動で大文字表示）
//  thumb    : TOP・一覧用のサムネイル画像
//  added    : サイトに公開した日（更新履歴に使われます。空だと履歴に出ません）
// ============================================================
window.RAMOTION_DATA = {

  oneshots: [
    { no: 3, file: 'post_03.html', title: '土佐電', date: '2026.09.01', operator: 'Tosaden Kotsu', thumb: '組み写真.jpg', added: '2026.10.06' },
    { no: 2, file: 'post_02.html', title: '老幼', date: '2025.11.22', operator: 'JR Freight', thumb: 'Oomiya_65.jpg', added: '2026.05.09' },
    { no: 1, file: 'post_01.html', title: 'SLもおか 茂木入換', date: '2025.11.02', operator: 'Mooka Railway', thumb: 'MookaDE10.jpg', added: '2026.02.15' }
  ],

  exhibitions: [
    { no: 1, file: 'Hankyu5300.html', title: '至高のマルーン', date: '2026.01.01', operator: 'Hankyu Railway', thumb: '5300-3.jpg', added: '2026.02.15' }
  ],

  // 記事以外のお知らせ（サイト開設、デザイン変更など）を履歴に載せたいとき
  notes: [
    { date: '2026.02.15', title: 'Official Site Open', desc: '鉄道写真ポートフォリオ「RAMOTION」を開設しました。' }
  ]
};
