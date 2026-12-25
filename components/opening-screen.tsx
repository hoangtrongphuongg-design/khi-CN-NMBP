/** Màn hình chờ khi vào từ trang chủ nmbp.company: chạy tiếp % trang chủ đang dở, có đủ nội dung mới mở ra.
 * Viết bằng script thường để hiện ngay, không phải chờ React. Còn phần tử [data-dang-tai] hoặc còn lệnh gọi mạng
 * là chưa xong; quá 12 giây thì vẫn mở ra để người dùng thấy tình trạng thật. */
const SCRIPT = `(() => {
  // Điện thoại bật "Trang web cho máy tính" tự báo là máy tính; đánh dấu màn hình cảm ứng để lúc đăng nhập máy chủ vẫn nhận ra.
  if (navigator.maxTouchPoints > 1 && matchMedia('(pointer: coarse)').matches) {
    document.cookie = 'man-hinh-cam-ung=1; path=/; max-age=34560000; samesite=lax' + (location.protocol === 'https:' ? '; secure' : '');
  }
  const saved = document.cookie.match(/(?:^|; )mo-tu-trang-chu=(\\d+)/);
  if (!saved) return;
  const domain = location.hostname.endsWith('nmbp.company') ? '; domain=nmbp.company; secure' : '';
  document.cookie = 'mo-tu-trang-chu=; path=/; max-age=0' + domain;
  const screen = document.getElementById('opening-screen');
  const bar = screen.querySelector('[role=progressbar]');
  const label = screen.querySelector('output');
  screen.hidden = false;
  let percent = Math.min(60, Number(saved[1])), pending = 0, quietSince = 0;
  const startedAt = performance.now();
  const realFetch = window.fetch;
  const countedFetch = (...args) => { pending++; return realFetch(...args).finally(() => { pending--; }); };
  window.fetch = countedFetch;
  const show = () => {
    const value = Math.round(percent);
    bar.setAttribute('aria-valuenow', value);
    bar.firstElementChild.style.transform = 'scaleX(' + percent / 100 + ')';
    label.textContent = value + '%';
  };
  const finish = () => {
    clearInterval(timer);
    if (window.fetch === countedFetch) window.fetch = realFetch;
    percent = 100;
    show();
    screen.style.opacity = 0;
    setTimeout(() => { screen.hidden = true; }, 250);
  };
  const timer = setInterval(() => {
    const now = performance.now();
    const loaded = document.readyState === 'complete';
    const busy = !loaded || pending > 0 || document.querySelector('[data-dang-tai]');
    if (busy) quietSince = 0;
    else quietSince ||= now;
    if ((quietSince && now - quietSince >= 200) || now - startedAt > 12000) return finish();
    const limit = document.readyState === 'loading' ? 70 : !loaded ? 80 : busy ? 95 : 98;
    percent += (limit - percent) * 0.08;
    show();
  }, 50);
  show();
})();`;

const CSS = `
#opening-screen { position: fixed; inset: 0; z-index: 9999; display: grid; place-content: center; justify-items: center; padding: 24px; background: #fff; text-align: center; transition: opacity 200ms ease-out; }
#opening-screen[hidden] { display: none; }
#opening-screen img { width: 74px; height: 96px; object-fit: contain; }
#opening-screen p { margin: 16px 0 0; color: #002b55; font-size: 16px; font-weight: 700; line-height: 1.5; }
#opening-screen [role=progressbar] { width: min(280px, 72vw); height: 8px; margin-top: 16px; overflow: hidden; border-radius: 99px; background: #dbe7f3; }
#opening-screen [role=progressbar] div { height: 100%; border-radius: 99px; background: #004a8f; transform: scaleX(0); transform-origin: left; }
#opening-screen output { margin: 8px 0 128px; color: #004a8f; font-size: 14px; font-weight: 700; line-height: 20px; font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { #opening-screen { transition: none; } }
`;

/** Nội dung là HTML thô để React không đụng vào phần script đã sửa. `name` là chữ cố định trong mã, không phải dữ liệu người dùng. */
const content = (name: string) => `
<img src="/opening-symbol.webp" alt="" width="74" height="96">
<p id="opening-screen-title">Đang mở ${name}</p>
<div role="progressbar" aria-labelledby="opening-screen-title" aria-valuemin="0" aria-valuemax="100"><div></div></div>
<output aria-hidden="true"></output>`;

export function OpeningScreen({ name }: { name: string }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div id="opening-screen" hidden suppressHydrationWarning dangerouslySetInnerHTML={{ __html: content(name) }} />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
