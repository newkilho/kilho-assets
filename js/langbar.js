/* 언어 제안 띠 (2026-11-12) — 자동 이동 대신
   head.php 맨 위 인라인 스크립트가 "브라우저 언어 ≠ 이 페이지 언어"라고 판단하면 이 파일을 불러 띄운다.
   자동 이동 대신 그 언어로 묻는다. 고르면 kilho-lang 쿠키에 남겨 다시 묻지 않는다.
     data-code   제안할 언어      data-cur   이 페이지 언어
     data-href   그 언어판 주소    data-flag  국기(css/flags.css .fi-<flag>)    data-dir  rtl 이면 'rtl'
   가운데 모달로 묻는다(2026-12-09, 그전 아래쪽 띠). go.kilho.net 을 거쳐 왔으면 묻지 않고 바로 간다.
   봇에게는 인라인 쪽에서 아예 부르지 않는다. data-flag 는 띠 시절 국기 — 모달은 쓰지 않는다. */
(function () {
	var me = document.currentScript;
	if (!me) return;
	var d = me.dataset;

	/* 질문 · 그 언어로 보기 · 그대로 보기 — 제안하는 언어로 쓴다 */
	var T = {
		ko: ['이 페이지를 한국어로 보시겠습니까?', '한국어로 보기', '그대로 보기'],
		en: ['View this page in English?', 'View in English', 'No thanks'],
		de: ['Diese Seite auf Deutsch anzeigen?', 'Auf Deutsch anzeigen', 'Nein, danke'],
		es: ['¿Ver esta página en español?', 'Ver en español', 'No, gracias'],
		fr: ['Afficher cette page en français ?', 'Afficher en français', 'Non merci'],
		id: ['Lihat halaman ini dalam Bahasa Indonesia?', 'Lihat dalam Bahasa Indonesia', 'Tidak, terima kasih'],
		it: ['Visualizzare questa pagina in italiano?', 'Visualizza in italiano', 'No, grazie'],
		ja: ['このページを日本語で表示しますか？', '日本語で表示', 'このまま表示'],
		nl: ['Deze pagina in het Nederlands bekijken?', 'Bekijken in het Nederlands', 'Nee, bedankt'],
		pl: ['Wyświetlić tę stronę po polsku?', 'Wyświetl po polsku', 'Nie, dziękuję'],
		pt: ['Ver esta página em português?', 'Ver em português', 'Não, obrigado'],
		ru: ['Открыть эту страницу на русском языке?', 'Открыть на русском', 'Нет, спасибо'],
		ar: ['هل تريد عرض هذه الصفحة باللغة العربية؟', 'العرض بالعربية', 'لا، شكرًا'],
		sv: ['Visa den här sidan på svenska?', 'Visa på svenska', 'Nej tack'],
		th: ['ต้องการดูหน้านี้เป็นภาษาไทยหรือไม่', 'ดูเป็นภาษาไทย', 'ไม่ ขอบคุณ'],
		tr: ['Bu sayfayı Türkçe görüntülemek ister misiniz?', 'Türkçe görüntüle', 'Hayır, teşekkürler'],
		vi: ['Xem trang này bằng tiếng Việt?', 'Xem bằng tiếng Việt', 'Không, cảm ơn'],
		zh: ['要以中文查看此页面吗？', '以中文查看', '不用了']
	};
	var t = T[d.code];
	if (!t) return;

	function keep(v) {
		document.cookie = 'kilho-lang=' + v + ';path=/;max-age=31536000;secure;samesite=lax';
	}

	/* go.kilho.net(앱 · 블로그 링크)을 거쳐 왔으면 묻지 않고 그 언어판으로 바로 간다 (사용자 2026-12-09).
	   봇은 JS 를 돌리지 않고, 인라인 쪽이 봇 UA 면 이 파일을 부르지도 않는다. ?langbar= 미리보기는 그대로 묻는다 */
	if (!/[?&]langbar=/.test(location.search) && /^https?:\/\/go\.kilho\.net(\/|$)/.test(document.referrer)) {
		keep(d.code);
		location.replace(d.href);
		return;
	}

	/* 가운데 모달 — 랜딩(_landing/langask.php)과 같은 모양 (2026-12-09, 그전 아래쪽 띠) */
	function show() {
		var css = document.createElement('style');
		css.textContent =
			'#kh-langbar{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.5);opacity:0;transition:opacity .2s}' +
			'#kh-langbar.on{opacity:1}' +
			'#kh-langbar>div{width:100%;max-width:22rem;padding:24px 22px 20px;border-radius:14px;background:#fff;color:#1a1a1a;box-shadow:0 12px 40px rgba(0,0,0,.35);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center}' +
			'#kh-langbar p{margin:0 0 18px;font-size:16px;font-weight:600}' +
			'#kh-langbar button{display:block;width:100%;cursor:pointer;border-radius:8px;padding:11px 14px;font:inherit;border:1px solid transparent}' +
			'#kh-langbar .y{background:#1a1a1a;color:#fff;margin-bottom:8px}' +
			'#kh-langbar .n{background:transparent;color:#555;border-color:#ddd}' +
			'@media (prefers-reduced-motion:reduce){#kh-langbar{transition:none}}';
		document.head.appendChild(css);

		var m = document.createElement('div');
		m.id = 'kh-langbar';
		m.innerHTML = '<div role="dialog" aria-modal="true"><p></p><button type="button" class="y"></button><button type="button" class="n"></button></div>';
		var box = m.firstChild;
		box.setAttribute('lang', d.code);
		if (d.dir) box.setAttribute('dir', d.dir);
		box.querySelector('p').textContent = t[0];
		box.querySelector('.y').textContent = t[1];
		box.querySelector('.n').textContent = t[2];

		function no() {
			keep(d.cur);
			document.removeEventListener('keydown', esc);
			m.classList.remove('on');
			setTimeout(function () { m.remove(); }, 250);
		}
		function esc(e) { if (e.key === 'Escape') no(); }
		box.querySelector('.y').onclick = function () { keep(d.code); location.href = d.href; };
		box.querySelector('.n').onclick = no;
		m.onclick = function (e) { if (e.target === m) no(); };
		document.addEventListener('keydown', esc);

		document.body.appendChild(m);
		requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add('on'); box.querySelector('.y').focus(); }); });
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
	else show();
})();
