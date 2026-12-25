"use client";

import { useEffect } from "react";

/** Hết giờ đăng nhập trên máy tính thì tự ra màn hình đăng nhập (điện thoại giữ 400 ngày). Xem đồng hồ mỗi 5 giây để máy vừa mở lại sau khi ngủ cũng ra ngay. */
export function AutoSignOut({ msLeft, loginUrl }: { msLeft: number; loginUrl: string }) {
  useEffect(() => {
    const endsAt = Date.now() + msLeft;
    const timer = setInterval(() => {
      // Mất mạng thì chờ có mạng lại, tránh rơi vào trang lỗi của trình duyệt.
      if (Date.now() < endsAt || !navigator.onLine) return;
      clearInterval(timer);
      window.location.replace(loginUrl);
    }, 5000);
    return () => clearInterval(timer);
  }, [msLeft, loginUrl]);
  return null;
}
