import type { MetadataRoute } from 'next';

/** Icon khi ghim web ra màn hình điện thoại Android; iPhone dùng `apple-icon.png`.
 * Giữ `display: 'browser'` để lối tắt vẫn mở bằng trình duyệt như trước. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Khí công nghiệp - NMBP',
    short_name: 'Khí',
    lang: 'vi',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#0A7AA9',
    icons: [
      { src: '/ghim-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/ghim-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/ghim-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
