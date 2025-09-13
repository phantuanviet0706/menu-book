import { useMemo } from "react";
import "./app.css";

/**
 * HQ1976 – Gallery cuộn dọc full màn hình (CSS thuần)
 * - Ảnh chiếm trọn 1 viewport (100vh), cuộn snap-y.
 * - Hai chế độ fit: "fullscreen" (fit màn) và "original" (giữ nguyên).
 * - Ảnh tự quét trong /src/assets/menu (Vite).
 */

type FitMode = "fullscreen" | "original";

// Quét ảnh trong /src/assets/menu bằng Vite
const modules = import.meta.glob<string>(
  "./assets/menu/**/*.{jpg,jpeg,png,webp,avif}",
  {
    eager: true,
    as: "url",
  }
);

// Sắp xếp theo tên có số (1,2,10…)
const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});
const IMAGES: string[] = Object.entries(modules)
  .sort((a, b) => collator.compare(a[0], b[0]))
  .map(([, url]) => url);

// ---- Thông tin biển hiệu ----
const SIGN_INFO = {
  brand: "Hội Quán 1976",
  code: "462",
  area: "Đội Cấn – Cống Vị",
  phonesDisplay: ["024.221.10329", "0961.668.839"],
  phonesDial: ["02422110329", "0961668839"],
};

function SignBanner() {
  return (
    <div
      className="sign-banner"
      role="banner"
      aria-label="Thông tin Hội Quán 1976"
    >
      <div className="sb-left">
        <div className="sb-line1">
          <span className="sb-name">
            HỘI QUÁN <b>1976</b>
          </span>
        </div>
        <div className="sb-sub">{SIGN_INFO.code + " " + SIGN_INFO.area}</div>
      </div>

      <div className="sb-right" aria-label="Số điện thoại liên hệ">
        <div className="sb-phone-title">ĐT:</div>
        <a
          className="sb-phone"
          href={`tel:${SIGN_INFO.phonesDial[0]}`}
          aria-label={`Gọi ${SIGN_INFO.phonesDisplay[0]}`}
        >
          {SIGN_INFO.phonesDisplay[0]}
        </a>
        <span className="sb-dot" aria-hidden>
          •
        </span>
        <a
          className="sb-phone"
          href={`tel:${SIGN_INFO.phonesDial[1]}`}
          aria-label={`Gọi ${SIGN_INFO.phonesDisplay[1]}`}
        >
          {SIGN_INFO.phonesDisplay[1]}
        </a>
      </div>
    </div>
  );
}

// ---- 1 slide ảnh full screen ----
function Slide({
  src,
  alt,
  fitMode,
}: {
  src: string;
  alt?: string;
  fitMode: FitMode;
}) {
  return (
    <section className="slide">
      {/* overlay tạo chiều sâu nhẹ */}
      <div
        className="overlay"
        aria-hidden
        style={{
          background:
            "radial-gradient(80% 60% at 50% 30%, var(--overlay-1), transparent 60%)," +
            "radial-gradient(60% 60% at 90% -10%, var(--overlay-2), transparent 60%)",
        }}
      />
      <img
        src={src}
        alt={alt || "Ảnh món"}
        className={fitMode === "fullscreen" ? "fullscreen" : "original"}
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}

export default function App({ images }: { images?: string[] }) {
  const slides = useMemo(() => {
    const arr = Array.isArray(images) && images.length ? images : IMAGES;
    return arr.filter(Boolean);
  }, [images]);

  return (
    <main className="menu-root">
      <header className="menu-header">
        <SignBanner />
      </header>

      <div className="menu-content">
        {slides.map((src, idx) => (
          <Slide key={idx} src={src} fitMode="fullscreen" />
        ))}
      </div>

      <footer className="footer">© {SIGN_INFO.brand}</footer>
    </main>
  );
}
