import Image from "next/image";
import { House } from "lucide-react";
import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth/session";
import { LoginScene } from "@/components/login-scene";
import "./login.css";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; "het-phien"?: string }> }) {
  if (await getCurrentProfile()) redirect("/dashboard");
  const { error, "het-phien": sessionEnded } = await searchParams;
  return (
    <div className="lg-page">
      {/* Panel logo: giữ đúng thứ tự VICEM HÀ TIÊN -> kỳ lân -> khẩu hiệu, màu xanh thật. */}
      <div className="lg-brand">
        <div className="lg-identity">
          <Image className="lg-logo-header" src="/brand/login/company-logo-header.png" width={911} height={213} alt="VICEM Hà Tiên" priority />
          <Image className="lg-logo-symbol" src="/brand/login/company-symbol.png" width={822} height={1064} alt="Biểu tượng kỳ lân" priority />
          <Image className="lg-logo-slogan" src="/brand/login/company-slogan.png" width={911} height={141} alt="Thương hiệu xi măng đầu tiên từ 1964" priority />
        </div>
        <p className="lg-copyright">© 2026. Hệ thống nội bộ Nhà máy Xi măng Bình Phước.</p>
      </div>

      <LoginScene />

      <main className="lg-form-area">
        <div className="lg-mobile-brand">
          <Image className="lg-logo-header" src="/brand/login/company-logo-header.png" width={911} height={213} alt="VICEM Hà Tiên" />
        </div>

        <section className="lg-card" aria-labelledby="lgTitle">
          <header className="lg-header">
            <span className="lg-eyebrow">Nhà máy Xi măng Bình Phước</span>
            <h1 id="lgTitle">Quản lý khí NMBP – Khí và vỏ chai</h1>
            <p>Đăng nhập để tiếp tục</p>
          </header>

          <form action="/api/auth/login" method="post" className="lg-body">
            {sessionEnded && !error ? <p className="login-ended" role="status">Phiên đăng nhập đã hết. Trên máy tính, mỗi lần đăng nhập dùng được 12 giờ, mời bạn đăng nhập lại.</p> : null}
            <label className="lg-field">
              <span>Tên đăng nhập *</span>
              <input name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Mã số danh bộ hoặc username" required />
            </label>
            <label className="lg-field">
              <span>Mật khẩu *</span>
              <input name="password" type="password" autoComplete="current-password" placeholder="Mật khẩu" required />
            </label>
            {error ? <div role="alert" className="lg-message">{error}</div> : null}
            <button type="submit" className="lg-submit">Đăng nhập</button>
            <p className="lg-note">CBCNV dùng mã số danh bộ. NCC dùng username do Admin cấp.</p>
            <a href="https://nmbp.company" className="login-home"><House size={18} aria-hidden="true" />Về trang chủ</a>
          </form>
        </section>
      </main>
    </div>
  );
}
