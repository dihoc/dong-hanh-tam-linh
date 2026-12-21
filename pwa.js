/* Cài Đồng Hành về điện thoại (Android và iPhone).
   Android/Chrome: bấm một nút là cài. iPhone/Safari: thầy chỉ từng bước. */
(function () {
  'use strict';

  /*goSw0736 go han SW + xoa cache*/if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});}).catch(function(){});}if(window.caches){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});}).catch(function(){});}

  var STR = {
    vi: {
      title: 'Con cài Đồng Hành về điện thoại nhé',
      body: 'Lần sau con chạm một cái là vào được ngay. Máy mất mạng, con vẫn mở được trang đã xem.',
      install: 'Con muốn cài app',
      later: 'Để sau nhé',
      foot: 'Cài app về điện thoại',
      howTitle: 'Con cài app theo các bước này nhé',
      close: 'Con hiểu rồi',
      ios: [
        'Con chạm nút Chia sẻ ở dưới màn hình nhé. Nút đó là hình ô vuông có mũi tên đi lên.',
        'Con kéo xuống một chút, rồi chạm “Thêm vào Màn hình chính”.',
        'Con chạm “Thêm” ở góc trên bên phải nhé. Xong rồi, biểu tượng hoa sen sẽ nằm trên màn hình điện thoại của con.'
      ],
      android: [
        'Con chạm nút ba chấm ở góc trên bên phải của Chrome nhé.',
        'Con chạm “Cài đặt ứng dụng”. Nếu không thấy dòng đó, con chạm “Thêm vào Màn hình chính” nhé.',
        'Con chạm “Cài đặt” để xác nhận nhé. Xong rồi, biểu tượng hoa sen sẽ nằm trên màn hình điện thoại của con.'
      ],
      inApp: 'Con đang mở trang trong một ứng dụng khác. Con hãy mở lll.vn bằng Safari hoặc Chrome trước nhé, rồi thầy chỉ con cài tiếp.',
      done: 'Con cài xong rồi nhé. Từ nay con chạm biểu tượng hoa sen trên màn hình là gặp thầy ngay.'
    },
    en: {
      title: 'Keep Đồng Hành on your phone',
      body: 'Next time, one tap brings you straight here. Pages you have opened still work without a connection.',
      install: 'Install the app',
      later: 'Maybe later',
      foot: 'Install the app',
      howTitle: 'Here is how to install it',
      close: 'Got it',
      ios: [
        'Tap the Share button at the bottom of your screen. It looks like a square with an arrow pointing up.',
        'Scroll down a little, then tap “Add to Home Screen”.',
        'Tap “Add” at the top right. The lotus icon will now sit on your home screen.'
      ],
      android: [
        'Tap the three dots at the top right of Chrome.',
        'Tap “Install app”. If you do not see it, tap “Add to Home screen”.',
        'Tap “Install” to confirm. The lotus icon will now sit on your home screen.'
      ],
      inApp: 'You are viewing this page inside another app. Please open lll.vn in Safari or Chrome first, then we will finish installing together.',
      done: 'All set. Tap the lotus icon on your home screen whenever you want to come back.'
    },
    th: {
      title: 'เก็บ Đồng Hành ไว้ในมือถือของคุณนะ',
      body: 'ครั้งหน้าแตะครั้งเดียวก็เข้ามาได้เลย หน้าที่เคยเปิดยังดูได้แม้ไม่มีเน็ต',
      install: 'ติดตั้งแอป',
      later: 'ไว้ทีหลังนะ',
      foot: 'ติดตั้งแอป',
      howTitle: 'ติดตั้งตามขั้นตอนนี้นะ',
      close: 'เข้าใจแล้ว',
      ios: [
        'แตะปุ่มแชร์ด้านล่างหน้าจอนะ เป็นรูปสี่เหลี่ยมมีลูกศรชี้ขึ้น',
        'เลื่อนลงนิดหน่อย แล้วแตะ “เพิ่มไปยังหน้าจอโฮม”',
        'แตะ “เพิ่ม” ที่มุมขวาบนนะ ไอคอนดอกบัวจะอยู่บนหน้าจอมือถือของคุณ'
      ],
      android: [
        'แตะจุดสามจุดที่มุมขวาบนของ Chrome นะ',
        'แตะ “ติดตั้งแอป” ถ้าไม่เห็น ให้แตะ “เพิ่มไปยังหน้าจอหลัก”',
        'แตะ “ติดตั้ง” เพื่อยืนยันนะ ไอคอนดอกบัวจะอยู่บนหน้าจอมือถือของคุณ'
      ],
      inApp: 'คุณกำลังเปิดหน้านี้ในแอปอื่นอยู่ เปิด lll.vn ด้วย Safari หรือ Chrome ก่อนนะ แล้วเราค่อยติดตั้งต่อกัน',
      done: 'เรียบร้อยแล้ว แตะไอคอนดอกบัวบนหน้าจอเมื่อไหร่ก็กลับมาหาเราได้เลย'
    },
    ko: {
      title: 'Đồng Hành을 휴대폰에 담아 두세요',
      body: '다음에는 한 번만 눌러도 바로 들어올 수 있어요. 열어 본 페이지는 인터넷이 없어도 볼 수 있어요.',
      install: '앱 설치하기',
      later: '나중에 할게요',
      foot: '앱 설치하기',
      howTitle: '이 순서대로 설치해 보세요',
      close: '알겠어요',
      ios: [
        '화면 아래쪽 공유 버튼을 눌러 주세요. 네모에 위쪽 화살표가 있는 모양이에요.',
        '조금 아래로 내린 뒤 “홈 화면에 추가”를 눌러 주세요.',
        '오른쪽 위 “추가”를 눌러 주세요. 연꽃 아이콘이 휴대폰 화면에 생길 거예요.'
      ],
      android: [
        'Chrome 오른쪽 위 점 세 개를 눌러 주세요.',
        '“앱 설치”를 눌러 주세요. 보이지 않으면 “홈 화면에 추가”를 눌러 주세요.',
        '“설치”를 눌러 확인해 주세요. 연꽃 아이콘이 휴대폰 화면에 생길 거예요.'
      ],
      inApp: '지금 다른 앱 안에서 이 페이지를 보고 계세요. 먼저 Safari나 Chrome에서 lll.vn을 열어 주세요. 그다음 설치를 도와드릴게요.',
      done: '설치가 끝났어요. 화면의 연꽃 아이콘을 누르면 언제든 다시 오실 수 있어요.'
    },
    ja: {
      title: 'Đồng Hànhをスマホに入れておきませんか',
      body: '次からはワンタップで開けます。開いたことのあるページは、ネットがなくても見られます。',
      install: 'アプリを入れる',
      later: 'あとでね',
      foot: 'アプリを入れる',
      howTitle: 'この手順で入れてみてくださいね',
      close: 'わかりました',
      ios: [
        '画面の下にある共有ボタンを押してください。四角に上向きの矢印がある形です。',
        '少し下にスクロールして、「ホーム画面に追加」を押してください。',
        '右上の「追加」を押してください。蓮のアイコンがスマホの画面に並びます。'
      ],
      android: [
        'Chromeの右上にある点が三つ並んだボタンを押してください。',
        '「アプリをインストール」を押してください。見当たらないときは「ホーム画面に追加」を押してください。',
        '「インストール」を押して確定してください。蓮のアイコンがスマホの画面に並びます。'
      ],
      inApp: '今は別のアプリの中でこのページを見ています。まずSafariかChromeでlll.vnを開いてくださいね。そのあと一緒にインストールしましょう。',
      done: 'できました。画面の蓮のアイコンを押せば、いつでも戻ってこられます。'
    },
    es: {
      title: 'Guarda Đồng Hành en tu teléfono',
      body: 'La próxima vez entrarás con un solo toque. Las páginas que ya abriste se pueden ver sin conexión.',
      install: 'Instalar la app',
      later: 'Mejor luego',
      foot: 'Instalar la app',
      howTitle: 'Instálala siguiendo estos pasos',
      close: 'Entendido',
      ios: [
        'Toca el botón Compartir en la parte inferior de la pantalla. Es un cuadrado con una flecha hacia arriba.',
        'Desliza un poco hacia abajo y toca «Añadir a pantalla de inicio».',
        'Toca «Añadir» arriba a la derecha. El icono de la flor de loto quedará en tu pantalla.'
      ],
      android: [
        'Toca los tres puntos arriba a la derecha en Chrome.',
        'Toca «Instalar aplicación». Si no lo ves, toca «Añadir a pantalla principal».',
        'Toca «Instalar» para confirmar. El icono de la flor de loto quedará en tu pantalla.'
      ],
      inApp: 'Estás viendo esta página dentro de otra aplicación. Abre lll.vn en Safari o Chrome primero, y luego terminamos de instalarla juntos.',
      done: 'Listo. Toca el icono de la flor de loto en tu pantalla cuando quieras volver.'
    }
  };

  function lang() {
    var l = '';
    try { l = localStorage.getItem('dhtl_lang') || ''; } catch (e) {}
    if (!l) l = (document.documentElement.lang || 'vi').slice(0, 2);
    return STR[l] ? l : 'vi';
  }
  var t = STR[lang()];

  var ua = navigator.userAgent || '';
  var isIOS = /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var inApp = /FBAN|FBAV|Instagram|Line\/|Zalo|MicroMessenger|TikTok/i.test(ua);
  var standalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    showBanner();
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    hideBanner();
    toast(t.done);
  });

  var css = document.createElement('style');
  /* banB2005: khung cai app tiep nen trang hien tai - trang giay kem chu muc,
     trang chu son mai (body.homeApp) nen son mai chu kem; khong hop navy lac tong. */
  css.textContent =
    '#dhtl-install{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:9990;background:#fffdf6;color:#173831;' +
    'border:1px solid #E4D9C4;border-radius:16px;padding:16px 18px;box-shadow:0 10px 34px rgba(23,56,49,.18);' +
    'display:flex;gap:14px;align-items:center;max-width:620px;margin:auto;font-size:17px;line-height:1.5}' +
    '#dhtl-install img{width:52px;height:52px;border-radius:12px;flex:none}' +
    '#dhtl-install b{display:block;font-size:18px;color:#173831}' +
    '#dhtl-install .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}' +
    '#dhtl-install button{min-height:52px;border-radius:999px;padding:10px 20px;font-size:17px;font-weight:700;cursor:pointer;border:0}' +
    '#dhtl-install .go{background:#A33E22;color:#fff}' +
    '#dhtl-install .no{background:transparent;color:#43564d;border:1.5px solid #cbbd8f}' +
    '#dhtl-how{position:fixed;inset:0;z-index:9991;background:rgba(23,56,49,.55);display:flex;align-items:flex-end;justify-content:center}' +
    '#dhtl-how .sheet{background:#fffdf6;color:#173831;border-radius:20px 20px 0 0;padding:24px 22px 30px;max-width:620px;width:100%;' +
    'max-height:88vh;overflow:auto;font-size:18px;line-height:1.6;box-sizing:border-box}' +
    '#dhtl-how h2{font-family:Georgia,serif;color:#173831;font-size:24px;margin:0 0 14px}' +
    '#dhtl-how ol{margin:0 0 8px;padding-left:26px}#dhtl-how li{margin:12px 0}' +
    '#dhtl-how button{width:100%;min-height:56px;border:0;border-radius:999px;background:#A33E22;color:#fff;' +
    'font-size:17px;font-weight:700;cursor:pointer;margin-top:16px}' +
    '#dhtl-toast{position:fixed;left:12px;right:12px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:9992;background:#fffdf6;color:#173831;border:1px solid #E4D9C4;' +
    'border-radius:14px;padding:14px 18px;max-width:620px;margin:auto;font-size:17px;text-align:center;box-shadow:0 10px 34px rgba(23,56,49,.18)}' +
    'body.homeApp #dhtl-install{background:#2a1c10;color:#f5efe4;border-color:#8a6d1f;box-shadow:0 10px 34px rgba(0,0,0,.45)}' +
    'body.homeApp #dhtl-install b{color:#f3dfae}' +
    'body.homeApp #dhtl-install .go{background:#A33E22;color:#fff}' +
    'body.homeApp #dhtl-install .no{color:#f5efe4;border-color:rgba(243,223,174,.55)}' +
    'body.homeApp #dhtl-toast{background:#2a1c10;color:#f5efe4;border-color:#8a6d1f}' +
    /* tuongPhan2227: ui.css p,li gan trang de len chu buoc cai app nen kem (thay chup 22:27) */
    '#dhtl-how .sheet,#dhtl-how li,#dhtl-how p,#dhtl-how h2{color:#173831!important;opacity:1!important}' +
    '#dhtl-install,#dhtl-install div,#dhtl-toast{color:#173831!important;opacity:1!important}' +
    'body.homeApp #dhtl-install,body.homeApp #dhtl-install div,body.homeApp #dhtl-toast{color:#f5efe4!important}' +
    '#dhtl-how button,#dhtl-install .go{color:#fff!important}';
  document.head.appendChild(css);

  function toast(msg) {
    var el = document.createElement('div');
    el.id = 'dhtl-toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 6000);
  }

  function showHow() {
    closeHow();
    var wrap = document.createElement('div');
    wrap.id = 'dhtl-how';
    var steps = inApp ? null : (isIOS ? t.ios : t.android);
    var inner = '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + t.howTitle + '">' +
      '<h2>' + t.howTitle + '</h2>';
    if (steps) {
      inner += '<ol>' + steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
    } else {
      inner += '<p>' + t.inApp + '</p>';
    }
    inner += '<button type="button" id="dhtl-how-close">' + t.close + '</button></div>';
    wrap.innerHTML = inner;
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeHow(); });
    document.body.appendChild(wrap);
    document.getElementById('dhtl-how-close').addEventListener('click', closeHow);
    document.getElementById('dhtl-how-close').focus();
  }
  function closeHow() {
    var el = document.getElementById('dhtl-how');
    if (el) el.remove();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeHow();
  });

  function startInstall() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') hideBanner();
        deferred = null;
      }).catch(function () { showHow(); });
    } else {
      showHow();
    }
  }

  function hideBanner() {
    var el = document.getElementById('dhtl-install');
    if (el) el.remove();
  }

  function dismissedRecently() {
    try {
      var at = parseInt(localStorage.getItem('dhtl_install_later') || '0', 10);
      return at && (Date.now() - at) < 7 * 24 * 3600 * 1000;
    } catch (e) { return false; }
  }

  function showBanner() {
    if (standalone || dismissedRecently() || document.getElementById('dhtl-install')) return;
    var el = document.createElement('div');
    el.id = 'dhtl-install';
    el.innerHTML = '<img src="https://api.lll.vn/icon-192.png" alt="">' +
      '<div><b>' + t.title + '</b>' + t.body +
      '<div class="acts"><button type="button" class="go">' + t.install + '</button>' +
      '<button type="button" class="no">' + t.later + '</button></div></div>';
    document.body.appendChild(el);
    el.querySelector('.go').addEventListener('click', startInstall);
    el.querySelector('.no').addEventListener('click', function () {
      try { localStorage.setItem('dhtl_install_later', String(Date.now())); } catch (e) {}
      hideBanner();
    });
  }

  function addFooterLink() {
    if (standalone) return;
    var nav = document.querySelector('footer.site nav.foot, footer nav');
    if (!nav || document.getElementById('dhtl-install-link')) return;
    var a = document.createElement('a');
    a.id = 'dhtl-install-link';
    a.href = '#cai-app';
    a.textContent = t.foot;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      startInstall();
    });
    nav.appendChild(a);
  }

  function init() {
    addFooterLink();
    /* iPhone không tự mời cài, nên thầy nhẹ nhàng mời sau vài giây.
       Android chờ trình duyệt sẵn sàng (beforeinstallprompt) hoặc mời luôn
       để khách bấm vào là thấy từng bước. */
    if (!standalone) setTimeout(showBanner, 25000);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.DHTL_INSTALL = { start: startInstall, show: showBanner };
})();
