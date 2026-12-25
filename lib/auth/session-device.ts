// Máy tính: đăng nhập dùng được 12 giờ rồi tự ra. Điện thoại, máy tính bảng: luôn giữ đăng nhập (400 ngày là hạn
// cookie dài nhất trình duyệt cho phép). Loại máy do trình duyệt tự báo lúc đăng nhập.
export const COMPUTER_SESSION_SECONDS = 12 * 60 * 60;
export const PHONE_SESSION_SECONDS = 400 * 24 * 60 * 60;

export function sessionSecondsFor(userAgent: string | null | undefined): number {
  return /Mobi|Android|iPhone|iPad/i.test(userAgent ?? "") ? PHONE_SESSION_SECONDS : COMPUTER_SESSION_SECONDS;
}
