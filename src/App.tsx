import { useMemo } from "react";

/**
 * HQ1976 – Gallery cuộn dọc full màn hình (CSS thuần)
 * - 18 ảnh, mỗi ảnh chiếm trọn 1 viewport (100vh), cuộn snap-y.
 * - Hai chế độ: "fullscreen" (fit màn, không méo/crop) và "original" (giữ nguyên size, không upscale).
 * - Ảnh tự động quét từ thư mục /src/assets/menu (Vite).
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

// ---- UI nhỏ: Brand ----
function BrandBadge() {
  return (
    <div className="brand-badge">
      <span className="brand-logo" aria-hidden>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="var(--ivory)">
          <path d="M5 8c2-2 4-3 7-3s5 1 7 3c1 1 1 3 0 4l-2 2-1-1 1-1c1-1 1-2 0-3-1-1-3-2-5-2s-4 1-5 2c-1 1-1 2 0 3l1 1-1 1-2-2c-1-1-1-3 0-4Z" />
        </svg>
      </span>
      <div className="brand-name">
        <div className="brand-sub">Trâu Kinh Bắc</div>
        <div className="brand-title">Hội Quán 1976</div>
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
      {/* overlay tạo chiều sâu */}
      <div
        className="overlay"
        aria-hidden
        style={{
          background:
            "radial-gradient(80% 60% at 50% 30%, var(--green)22, transparent 60%)," +
            "radial-gradient(60% 60% at 90% -10%, var(--terracotta)22, transparent 60%)",
        }}
      />
      {fitMode === "fullscreen" ? (
        <img
          src={src}
          alt={alt || "Ảnh món"}
          className="fullscreen"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <img
          src={src}
          alt={alt || "Ảnh món"}
          className="original"
          loading="lazy"
          decoding="async"
        />
      )}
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
        <BrandBadge />
        {/* <FitToggle fitMode={fitMode} setFitMode={setFitMode} /> */}
      </header>

      <div className="menu-content">
        {slides.map((src, idx) => (
          <Slide key={idx} src={src} fitMode="fullscreen" />
        ))}
      </div>

      <footer className="footer">© Hội Quán 1976</footer>
    </main>
  );
}
