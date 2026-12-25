// Máy tính: đăng nhập dùng được 12 giờ rồi tự ra. Điện thoại, máy tính bảng: luôn giữ đăng nhập (400 ngày là hạn
// cookie dài nhất trình duyệt cho phép). Loại máy do trình duyệt tự báo lúc đăng nhập.
export const COMPUTER_SESSION_SECONDS = 12 * 60 * 60;
export const PHONE_SESSION_SECONDS = 400 * 24 * 60 * 60;

/** `cookies`: cả dòng cookie của lệnh đăng nhập. Dấu màn hình cảm ứng do màn hình chờ đặt, cho điện thoại, iPad bật "Trang web cho máy tính";
 *  máy Windows có màn hình cảm ứng vẫn là máy tính. */
function isPhone(userAgent: string | null | undefined, cookies?: string | null): boolean {
  const agent = userAgent ?? "";
  return /Mobi|Android|iPhone|iPad/i.test(agent) || (/(?:^|; )man-hinh-cam-ung=1/.test(cookies ?? "") && !/Windows|CrOS/.test(agent));
}

export function sessionSecondsFor(userAgent: string | null | undefined, cookies?: string | null): number {
  return isPhone(userAgent, cookies) ? PHONE_SESSION_SECONDS : COMPUTER_SESSION_SECONDS;
}
