import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Heart,
  Music2,
  X,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Menu,
  Check,
  Flower2,
  MapPin,
  Gift,
  Copy,
  Download,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { wedding, milestones } from "./content";
import "./style.css";
import {
  AmbientCelebration,
  CelebrationCanvas,
  celebrate,
} from "./MotionEffects";

const fmtDate = (date) =>
  new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
    .format(new Date(date))
    .replaceAll("/", " . ");
const initials = (name) => name.trim().split(/\s+/).at(-1)?.[0] || "♡";
function App() {
  const config = wedding;
  const [effectsOn, setEffectsOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", changed);
    return () => preference.removeEventListener("change", changed);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.effects =
      effectsOn && !reducedMotion ? "on" : "off";
  }, [effectsOn, reducedMotion]);
  const [menu, setMenu] = useState(false),
    [modal, setModal] = useState(null),
    [photo, setPhoto] = useState(0),
    [playing, setPlaying] = useState(false),
    [toast, setToast] = useState(""),
    [opened, setOpened] = useState(false),
    [rsvp, setRsvp] = useState(false),
    [remaining, setRemaining] = useState([0, 0, 0, 0]);
  const audio = useRef(null),
    returnFocus = useRef(null),
    modalRef = useRef(null);
  const notify = (text) => {
    setToast(text);
  };
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 4200);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useEffect(() => {
    document.documentElement.dataset.theme = config.theme;
    document.title = `${config.groom} & ${config.bride} — Một đời, bên nhau`;
  }, [config]);
  useEffect(() => {
    const tick = () => {
      const s = Math.max(
        0,
        Math.floor(
          (new Date(`${config.date}T${config.time}:00+07:00`) - Date.now()) /
            1000,
        ),
      );
      setRemaining([
        Math.floor(s / 86400),
        Math.floor(s / 3600) % 24,
        Math.floor(s / 60) % 60,
        s % 60,
      ]);
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [config.date, config.time]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!modal) return;
    returnFocus.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(
      () => modalRef.current?.querySelector("button,input")?.focus(),
      80,
    );
    const key = (e) => {
      if (e.key === "Escape") setModal(null);
      if (modal === "gallery") {
        if (e.key === "ArrowRight")
          setPhoto((p) => (p + 1) % config.gallery.length);
        if (e.key === "ArrowLeft")
          setPhoto(
            (p) => (p + config.gallery.length - 1) % config.gallery.length,
          );
      }
      if (e.key === "Tab") {
        const els = Array.from(
          modalRef.current?.querySelectorAll(
            "button,a[href],input,select,textarea",
          ) || [],
        ).filter((el) => !el.closest("[inert]"));
        if (!els?.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", key);
      returnFocus.current?.focus();
    };
  }, [modal, config.gallery.length]);
  async function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    player.volume = 0.6;
    try {
      await player.play();
    } catch {
      notify("Chưa phát được nhạc. Bạn chạm nút nhạc để thử lại nhé.");
    }
  }
  function calendar(family) {
    const esc = (x) =>
      x
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    const day = config.date.replaceAll("-", "");
    const start =
      new Date(`${config.date}T${config.time}:00+07:00`)
        .toISOString()
        .replace(/[-:]/g, "")
        .split(".")[0] + "Z";
    const stamp =
      new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const locations = family
      ? family.address
      : config.families.map((f) => `${f.label}: ${f.address}`).join("; ");
    const data = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding//VI",
      "BEGIN:VEVENT",
      `UID:wedding-${day}-${family?.id || "both"}@local`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `SUMMARY:${esc(`Đám cưới ${config.groom} & ${config.bride}${family ? ` — ${family.label}` : ""}`)}`,
      `LOCATION:${esc(locations)}`,
      `DESCRIPTION:${esc(`${config.lunarDate}. ${config.timeLabel} (giờ Việt Nam)${config.timeTentative ? " — giờ dự kiến" : ""}.`)}`,
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    download(
      data,
      `ngay-chung-minh${family ? "-" + family.id : ""}.ics`,
      "text/calendar",
    );
    notify("Đã tải lịch ngày cưới kèm giờ tổ chức dự kiến về máy.");
  }
  function download(data, name, type) {
    const url = URL.createObjectURL(new Blob([data], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const giftFamily = config.families.find(
    (family) => modal === `gift-${family.id}`,
  );
  const monogram = `${initials(config.groom)}${initials(config.bride)}`;
  const nav = [
    ["Câu chuyện", "#story"],
    ["Khoảnh khắc", "#moments"],
    ["Hai bên gia đình", "#celebration"],
  ];
  return (
    <>
      <a className="skip-link" href="#main">
        Đến nội dung
      </a>
      <header className="header" inert={modal ? true : undefined}>
        <a className="brand" href="#" aria-label="Trang đầu">
          <span className="monogram">
            {monogram[0]}
            <i>&</i>
            {monogram[1]}
          </span>
          <span>THE WEDDING DAY</span>
        </a>
        <nav
          aria-label="Điều hướng"
          className={menu ? "nav mobile-open" : "nav"}
        >
          {nav.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>
              {name}
            </a>
          ))}
          <a className="nav-rsvp" href="#rsvp" onClick={() => setMenu(false)}>
            Bạn sẽ đến chứ? <ArrowUpRight size={14} />
          </a>
        </nav>
        <button
          className="menu-button icon-button"
          aria-label={menu ? "Đóng menu" : "Mở menu"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main id="main" inert={modal ? true : undefined}>
        <section className="hero" aria-label="Lời mời cưới">
          <HeroSlideshow
            slides={config.heroSlides}
            suspended={Boolean(modal)}
          />
          <div className="hero-shade" />
          <div className="hero-top">
            <span>A LITTLE MOMENT. A LIFETIME OF LOVE.</span>
            <span>EST. {new Date(config.date).getFullYear()}</span>
          </div>
          <div className="hero-content">
            <span className="eyebrow light">WE’RE GETTING MARRIED</span>
            <h1>
              Một đời,
              <br />
              <em>
                bên nhau.
                <span className="title-twinkle" aria-hidden="true">
                  ✧
                </span>
              </em>
            </h1>
            <p>Một lời mời nhỏ, cho ngày hạnh phúc thật lớn.</p>
            <button
              className="button ivory"
              onClick={() => {
                setOpened(false);
                setModal("invitation");
              }}
            >
              Mở lời mời của chúng mình <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="hero-bottom">
            <div className="hero-names">
              {config.groom} <span>&</span> {config.bride}
              <small>
                {fmtDate(config.date)} <span>·</span> {config.timeLabel}
                {config.timeTentative ? " (dự kiến)" : ""}
                <br />
                {config.location}
              </small>
            </div>
            <a className="scroll-cue" href="#intro">
              <span>CUỘN ĐỂ KHÁM PHÁ</span>
              <ArrowDown size={20} />
            </a>
          </div>
          <span className="side-caption">CHAPTER ONE OF FOREVER</span>
        </section>
        <section id="intro" className="intro section-pad">
          <div className="flower-mark" data-reveal>
            <Flower2 size={38} strokeWidth={1} />
          </div>
          <span className="eyebrow" data-reveal>
            YOU, ME & ALL THE LITTLE THINGS
          </span>
          <h2 data-reveal>
            Chẳng cần một tình yêu hoàn hảo.
            <br />
            Chỉ cần <em>mình có nhau.</em>
          </h2>
          <p className="intro-copy" data-reveal>
            {config.quote}
            <br />
            Và sẽ thật trọn vẹn, nếu ngày ấy có bạn ở bên.
          </p>
          <div className="intro-sign" data-reveal>
            {config.groom} <span>&</span> {config.bride}
          </div>
          <button
            className="love-note-button"
            onClick={(e) => {
              celebrate(e.currentTarget);
              if (!effectsOn || reducedMotion)
                notify("Một chút yêu thương dành cho chúng mình ♡");
            }}
          >
            <Heart size={17} strokeWidth={1.4} />
            <span>Thả một chút yêu</span>
            <Sparkles size={14} />
          </button>
          <span className="section-number">01 / OUR LITTLE FOREVER</span>
        </section>
        <section id="story" className="story section-pad">
          <div className="story-visual" data-reveal>
            <div className="story-frame">
              <img
                src={config.storyImage}
                alt="Một khoảnh khắc tình yêu — ảnh minh họa"
                loading="lazy"
              />
            </div>
            <span className="photo-note">It was always you.</span>
            <div className="round-stamp">
              <span>TOGETHER IS</span>
              <Heart size={27} strokeWidth={1} />
              <span>A BEAUTIFUL PLACE</span>
            </div>
          </div>
          <div className="story-copy" data-reveal>
            <span className="eyebrow">OUR STORY</span>
            <h2>
              Từ một lần gặp gỡ,
              <br />
              đến <em>một đời thương.</em>
            </h2>
            <p>
              {config.story ||
                "Câu chuyện của chúng mình sẽ được viết tiếp tại đây. Hẹn bạn cùng đọc những kỷ niệm đẹp nhé."}
            </p>
            {milestones.length > 0 && (
              <div className="timeline">
                {milestones.map((m, i) => (
                  <article key={m.year}>
                    <span className="timeline-dot" />
                    <small>{m.year}</small>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
        <section className="countdown section-pad">
          <span className="eyebrow" data-reveal>
            EVERY SECOND, CLOSER TO YOU
          </span>
          <h2 data-reveal>
            Đếm từng nhịp <em>yêu thương.</em>
          </h2>
          <div
            className="countdown-digits"
            aria-label="Đếm ngược đến ngày cưới"
          >
            {remaining.map((n, i) => (
              <div key={i}>
                <span>{String(n).padStart(2, "0")}</span>
                <small>{["NGÀY", "GIỜ", "PHÚT", "GIÂY"][i]}</small>
              </div>
            ))}
          </div>
          <WeddingCalendar config={config} />
          <button className="text-button" onClick={() => calendar()}>
            <CalendarDays size={16} /> Lưu ngày của chúng mình{" "}
            <ArrowUpRight size={15} />
          </button>
          <div className="countdown-flower">
            <Flower2 size={240} strokeWidth={0.4} />
          </div>
        </section>
        <section id="moments" className="moments section-pad">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">THE WAY WE LOVE</span>
              <h2>
                Những điều <em>muốn giữ.</em>
              </h2>
            </div>
            <p>
              Một cái nhìn. Một cái nắm tay.
              <br />
              Những khoảnh khắc trở thành mãi mãi.
            </p>
          </div>
          <div className="gallery">
            {config.gallery.map((src, i) => (
              <button
                className={`gallery-item gallery-${i}`}
                data-reveal
                key={i}
                onClick={() => {
                  setPhoto(i);
                  setModal("gallery");
                }}
                aria-label={`Xem ảnh ${i + 1} phóng to`}
              >
                <img
                  src={src}
                  loading="lazy"
                  alt={
                    [
                      "Những phút giây bên nhau",
                      "Một ngày đầy nắng",
                      "Những chi tiết của tình yêu",
                      "Cùng nhau đi đến mãi sau",
                    ][i]
                  }
                />
                <span className="gallery-overlay">
                  <span>0{i + 1} / OUR MEMORIES</span>
                  <ArrowUpRight size={24} />
                </span>
              </button>
            ))}
          </div>
          <div className="gallery-footer">
            <span>ẢNH MINH HỌA · KỶ NIỆM THẬT SẼ ĐƯỢC VIẾT TIẾP</span>
            <span className="handwritten">Little things, big love.</span>
          </div>
        </section>
        <section className="quote-band">
          <span>to have & to hold</span>
          <Heart size={28} strokeWidth={1} />
          <span>from this day forward</span>
        </section>
        <section id="celebration" className="celebration section-pad">
          <div className="center" data-reveal>
            <span className="eyebrow">THE DAY WE SAY “I DO”</span>
            <h2>
              Một ngày, <em>trọn niềm vui.</em>
            </h2>
            <p>
              Hãy đến, mang theo nụ cười và cùng chúng mình tạo nên kỷ niệm.
            </p>
          </div>
          <div className="family-intro" data-reveal>
            <span>HAI GIA ĐÌNH</span>
            <Heart size={18} strokeWidth={1} />
            <span>MỘT NGÀY CHUNG VUI</span>
          </div>
          <div className="event-layout family-layout">
            {config.families.map((family) => (
              <article
                className="event-card family-card"
                data-reveal
                key={family.id}
              >
                <Flower2 size={32} strokeWidth={1} />
                <span className="eyebrow">TRÂN TRỌNG KÍNH MỜI</span>
                <h3>{family.label}</h3>
                <span className="family-role">
                  {family.id === "groom" ? "CHÚ RỂ" : "CÔ DÂU"}
                </span>
                <h4 className="family-name">{config[family.id]}</h4>
                <div className="hairline" />
                <div className="event-date">{fmtDate(config.date)}</div>
                <p className="lunar-date">{config.lunarDate}</p>
                <span className="time-pending">
                  {config.timeLabel}
                  {config.timeTentative ? " · Giờ dự kiến" : ""}
                </span>
                <div className="family-address">
                  <MapPin size={19} strokeWidth={1} />
                  <p>{family.address}</p>
                </div>
                <iframe
                  className="family-map"
                  src={family.mapEmbed}
                  title={`Bản đồ ${family.label} — ${family.address}`}
                  width="600"
                  height="300"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="family-actions">
                  <a
                    className="text-button"
                    href={family.mapLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Mở bản đồ <ArrowUpRight size={16} />
                  </a>
                  <button
                    className="text-button"
                    onClick={() => calendar(family)}
                  >
                    Lưu ngày cưới <CalendarDays size={16} />
                  </button>
                </div>
                <div className="family-gift">
                  <button
                    className="gift-trigger"
                    aria-label={`Mở hộp quà mừng ${family.label.toLowerCase()}`}
                    onClick={(e) => {
                      celebrate(e.currentTarget, "flowers");
                      setModal(`gift-${family.id}`);
                    }}
                  >
                    <span className="gift-icon">
                      <Gift size={30} strokeWidth={1.3} />
                      <Heart
                        className="gift-heart"
                        size={13}
                        fill="currentColor"
                      />
                    </span>
                    <span>
                      <span className="eyebrow">GỬI CHÚT YÊU THƯƠNG</span>
                      <strong>Hộp quà mừng</strong>
                      <small>Dành cho {config[family.id]}</small>
                    </span>
                    <ArrowUpRight size={20} strokeWidth={1} />
                  </button>
                  <p>Sự hiện diện của bạn là món quà quý nhất.</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="rsvp" className="rsvp section-pad">
          <div className="rsvp-copy" data-reveal>
            <span className="eyebrow">SAVE A SEAT, SHARE THE LOVE</span>
            <h2>
              Ngày vui này,
              <br />
              <em>có bạn nhé?</em>
            </h2>
            <p>
              Sự hiện diện của bạn là món quà đẹp nhất.
              <br />
              Để chúng mình chuẩn bị một chỗ ngồi thật ấm áp dành cho bạn.
            </p>
            <div className="rsvp-sign">
              <Heart size={20} strokeWidth={1} /> With love, {config.groom} &{" "}
              {config.bride}
            </div>
          </div>
          <form
            className="rsvp-form"
            data-reveal
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              try {
                const list = JSON.parse(
                  localStorage.getItem("wedding-rsvps") || "[]",
                );
                list.push({
                  ...Object.fromEntries(form),
                  createdAt: new Date().toISOString(),
                });
                localStorage.setItem("wedding-rsvps", JSON.stringify(list));
                celebrate(e.currentTarget, "flowers");
                setRsvp(true);
              } catch {
                notify("Trình duyệt chưa lưu được. Vui lòng thử lại.");
              }
            }}
          >
            {rsvp ? (
              <div className="success">
                <div className="success-icon">
                  <Check size={30} />
                </div>
                <h3>Cảm ơn bạn thật nhiều!</h3>
                <p>
                  Lời nhắn đã lưu thử trên trình duyệt này.
                  <br />
                  Chưa được gửi đến cô dâu, chú rể.
                </p>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setRsvp(false)}
                >
                  Viết thêm lời nhắn <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <label>
                  Tên thân thương của bạn
                  <input
                    name="name"
                    placeholder="Cho chúng mình biết tên bạn nhé"
                    maxLength={100}
                    required
                    autoComplete="name"
                  />
                </label>
                <div className="form-row">
                  <label>
                    Bạn sẽ tham dự chứ?
                    <select name="attendance">
                      <option value="yes">Mình chắc chắn sẽ đến ♡</option>
                      <option value="maybe">Mình sẽ xác nhận sau</option>
                      <option value="no">Tiếc quá, mình không đến được</option>
                    </select>
                  </label>
                  <label>
                    Số khách
                    <select name="guests">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Một lời nhắn dành cho chúng mình
                  <textarea
                    name="message"
                    placeholder="Gửi chút yêu thương…"
                    rows={3}
                    maxLength={1000}
                  />
                </label>
                <button className="button dark" type="submit">
                  Gửi lời hồi đáp <ArrowUpRight size={17} />
                </button>
                <p className="form-note">
                  Bản thử nghiệm · Hồi đáp chỉ lưu trên thiết bị của bạn.
                </p>
              </>
            )}
          </form>
        </section>
        <footer>
          <div className="footer-top">
            <span className="eyebrow">AND SO, OUR FOREVER BEGINS.</span>
            <h2>
              {config.groom} <em>&</em> {config.bride}
            </h2>
            <p>Cảm ơn vì đã là một phần trong câu chuyện của chúng mình.</p>
            <Heart size={20} strokeWidth={1} />
          </div>
          <div className="footer-bottom">
            <span>MADE WITH LOVE · {new Date(config.date).getFullYear()}</span>
            <button onClick={() => setModal("credits")}>Ảnh & âm nhạc</button>
            <a href="#">VỀ ĐẦU TRANG ↑</a>
          </div>
        </footer>
      </main>
      <audio
        ref={audio}
        src={config.music.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          notify("Không tải được bài hát. Bạn thử lại khi có kết nối nhé.");
        }}
      />
      <AmbientCelebration enabled={effectsOn && !reducedMotion} />
      <CelebrationCanvas enabled={effectsOn && !reducedMotion} />
      <div className="floating-tools" inert={modal ? true : undefined}>
        {!reducedMotion && (
          <button
            className="effects-button"
            onClick={() => setEffectsOn((value) => !value)}
            aria-label={
              effectsOn ? "Tắt hiệu ứng lấp lánh" : "Bật hiệu ứng lấp lánh"
            }
            aria-pressed={effectsOn}
            title={
              effectsOn ? "Tắt hiệu ứng lấp lánh" : "Bật hiệu ứng lấp lánh"
            }
          >
            <Sparkles size={18} />
          </button>
        )}
        <button
          className={`music-button ${playing ? "playing" : ""}`}
          onClick={toggleMusic}
          aria-label={playing ? "Tạm dừng Váy Cưới" : "Phát Váy Cưới"}
          aria-pressed={playing}
          title={playing ? "Tạm dừng Váy Cưới" : "Phát Váy Cưới"}
        >
          {playing ? (
            <span className="music-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          ) : (
            <Music2 size={18} />
          )}
          <span>{playing ? "Đang ngân nga" : config.music.title}</span>
        </button>
      </div>
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      {modal && (
        <div
          className={`modal-backdrop ${modal === "gallery" ? "gallery-backdrop" : ""}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div
            ref={modalRef}
            className={`modal modal-${modal}`}
            role="dialog"
            aria-modal="true"
            aria-label={
              {
                gallery: "Album ảnh cưới",
                invitation: "Thiệp mời cưới",
                credits: "Nguồn ảnh và âm nhạc",
              }[modal] ||
              (giftFamily
                ? `Hộp quà mừng ${giftFamily.label.toLowerCase()}`
                : "Hộp thoại")
            }
          >
            <button
              className="close-modal icon-button"
              aria-label="Đóng"
              onClick={() => setModal(null)}
            >
              <X size={23} />
            </button>
            {giftFamily && (
              <GiftDetails
                family={giftFamily}
                name={config[giftFamily.id]}
                notify={notify}
              />
            )}
            {modal === "gallery" && (
              <>
                <img
                  className="lightbox-photo"
                  src={config.gallery[photo]}
                  alt={`Ảnh minh họa cưới ${photo + 1}`}
                />
                <div className="lightbox-nav">
                  <button
                    className="icon-button"
                    aria-label="Ảnh trước"
                    onClick={() =>
                      setPhoto(
                        (photo + config.gallery.length - 1) %
                          config.gallery.length,
                      )
                    }
                  >
                    <ChevronLeft />
                  </button>
                  <span>
                    {String(photo + 1).padStart(2, "0")} /{" "}
                    {String(config.gallery.length).padStart(2, "0")}
                  </span>
                  <button
                    className="icon-button"
                    aria-label="Ảnh tiếp"
                    onClick={() =>
                      setPhoto((photo + 1) % config.gallery.length)
                    }
                  >
                    <ChevronRight />
                  </button>
                </div>
              </>
            )}
            {modal === "invitation" && opened && (
              <div className="petals" aria-hidden="true">
                {Array.from({ length: 18 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      "--x": `${(i * 37) % 100}%`,
                      "--delay": `${i * 0.09}s`,
                      "--spin": `${i * 43}deg`,
                    }}
                  />
                ))}
              </div>
            )}
            {modal === "invitation" && (
              <div className={`invitation ${opened ? "is-open" : ""}`}>
                <div
                  className="envelope-front"
                  inert={opened ? true : undefined}
                >
                  <span className="eyebrow">GỬI NGƯỜI THƯƠNG MẾN</span>
                  <div className="envelope-lines" />
                  <button
                    className="wax-seal"
                    onClick={(e) => {
                      setOpened(true);
                      celebrate(e.currentTarget, "flowers");
                    }}
                    aria-label="Mở niêm phong thiệp"
                  >
                    <Heart size={28} strokeWidth={1} />
                  </button>
                  <p>
                    Chạm vào dấu niêm phong
                    <br />
                    để mở một lời mời đặc biệt.
                  </p>
                </div>
                <div
                  className="invitation-letter"
                  inert={!opened ? true : undefined}
                >
                  <Flower2 size={35} strokeWidth={1} />
                  <span className="eyebrow">CHÚNG MÌNH SẮP KẾT HÔN</span>
                  <h2>
                    {config.groom}
                    <em>&</em>
                    {config.bride}
                  </h2>
                  <p>
                    Trân trọng mời bạn cùng chung vui
                    <br />
                    trong ngày bắt đầu hành trình mới.
                  </p>
                  <strong>{fmtDate(config.date)}</strong>
                  <p className="invitation-lunar">{config.lunarDate}</p>
                  <div className="invitation-families">
                    {config.families.map((family) => (
                      <div key={family.id}>
                        <span className="eyebrow">{family.label}</span>
                        <p>{family.address}</p>
                      </div>
                    ))}
                  </div>
                  <span className="tiny-note">
                    {config.timeLabel}
                    {config.timeTentative ? " · Giờ dự kiến" : ""}
                  </span>
                  <button
                    className="button dark"
                    onClick={() => {
                      setModal(null);
                      document
                        .querySelector("#rsvp")
                        .scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Mình sẽ đến <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            )}
            {modal === "credits" && (
              <div className="credits">
                <span className="eyebrow">WITH GRATITUDE</span>
                <h2>
                  Những điều làm nên
                  <br />
                  <em>cảm xúc.</em>
                </h2>
                <p>
                  Ảnh minh họa từ Unsplash. Các nhân vật trong ảnh không phải cô
                  dâu, chú rể của thiệp này.
                </p>
                <p>
                  Nhạc cưới:{" "}
                  <a href={config.music.url} target="_blank" rel="noreferrer">
                    “{config.music.title}” — {config.music.artist}
                  </a>
                  , phát từ tệp MP3 do cô dâu, chú rể cung cấp.
                </p>
                <p>
                  Thông tin hai bên gia đình đã được cập nhật. Ảnh vẫn là ảnh
                  minh họa; câu chuyện sẽ được bổ sung sau, giờ tổ chức đang là
                  dự kiến.
                </p>
                <a className="text-button" href="/credits.txt" target="_blank">
                  Xem nguồn ảnh và giấy phép <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
function GiftDetails({ family, name, notify }) {
  const accountRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(family.gift.account);
      setCopied(true);
      setCopyError(false);
      notify(`Đã sao chép số tài khoản ${family.label.toLowerCase()}.`);
    } catch {
      setCopyError(true);
      accountRef.current?.focus();
      accountRef.current?.select();
    }
  }
  return (
    <div className="gift-details">
      <span className="gift-modal-icon">
        <Gift size={30} strokeWidth={1.2} />
      </span>
      <span className="eyebrow">
        {family.label} · {name}
      </span>
      <h2>
        Hộp quà <em>yêu thương.</em>
      </h2>
      <p className="gift-intro">
        Một lời chúc, một chút yêu thương.
        <br />
        Chúng mình trân trọng và cảm ơn bạn thật nhiều.
      </p>
      <img
        className="gift-qr"
        src={family.gift.qr}
        alt={`Mã QR nhận quà mừng ${family.label.toLowerCase()} — ${family.gift.holder}, ${family.gift.bank}`}
        width="280"
        height="280"
      />
      <p className="qr-help">Quét mã bằng ứng dụng ngân hàng</p>
      <dl className="gift-bank-info">
        <div>
          <dt>Ngân hàng</dt>
          <dd>
            {family.gift.bank}
            {family.gift.branch && <small>{family.gift.branch}</small>}
          </dd>
        </div>
        <div>
          <dt>Chủ tài khoản</dt>
          <dd>{family.gift.holder}</dd>
        </div>
      </dl>
      <label className="gift-account-label">
        Số tài khoản
        <input
          ref={accountRef}
          className="gift-account"
          aria-label={`Số tài khoản ${family.label.toLowerCase()}`}
          value={family.gift.account}
          readOnly
          onFocus={(e) => e.target.select()}
        />
      </label>
      <button className="button dark gift-copy" onClick={copyAccount}>
        {copied ? <Check size={17} /> : <Copy size={17} />}{" "}
        {copied ? "Đã sao chép" : "Sao chép số tài khoản"}
      </button>
      {copyError && (
        <p className="gift-copy-error" role="status">
          Trình duyệt chưa cho phép sao chép tự động. Số tài khoản đã được chọn;
          bạn nhấn giữ hoặc dùng Ctrl/Cmd+C để sao chép nhé.
        </p>
      )}
      <a
        className="text-button"
        href={family.gift.qr}
        download={`QR-${family.id}.png`}
      >
        <Download size={15} />
        Lưu mã QR
      </a>
    </div>
  );
}

function HeroSlideshow({ slides, suspended }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [ready, setReady] = useState([]);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(preference.matches);
    const visibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(root.current);
    preference.addEventListener("change", change);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", change);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const running = !paused && !reduced && visible && pageVisible && !suspended;
  useEffect(() => {
    if (!running || ready.length < 2) return;
    const timer = setTimeout(() => {
      for (let step = 1; step < slides.length; step++) {
        const next = (active + step) % slides.length;
        if (ready.includes(next)) {
          setActive(next);
          break;
        }
      }
    }, 3600);
    return () => clearTimeout(timer);
  }, [active, running, ready, slides.length]);
  return (
    <div
      ref={root}
      className={`hero-slideshow ${running ? "is-running" : "is-paused"}`}
      role="group"
      aria-roledescription="trình chiếu"
      aria-label="Những khoảnh khắc của chúng mình"
    >
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`hero-slide ${index === active ? "is-active" : ""}`}
            aria-hidden={index !== active}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              style={{
                "--position": slide.position,
                "--mobile-position": slide.mobilePosition,
              }}
              onLoad={async (e) => {
                const image = e.currentTarget;
                try {
                  await image.decode();
                } catch {}
                setReady((current) =>
                  current.includes(index) ? current : [...current, index],
                );
              }}
            />
          </div>
        ))}
      </div>
      <div className="slideshow-controls">
        <span className="slide-count" aria-live="off">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </span>
        <div className="slide-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              disabled={!ready.includes(index)}
              aria-label={`Xem ảnh bìa ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => {
                setActive(index);
                setPaused(true);
              }}
            >
              <span />
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            className="slideshow-toggle"
            aria-label={
              paused ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu"
            }
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </div>
  );
}

function WeddingCalendar({ config }) {
  const [year, month, selected] = config.date.split("-").map(Number);
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = Array.from(
    { length: Math.ceil((offset + count) / 7) * 7 },
    (_, i) => {
      const day = i - offset + 1;
      return day > 0 && day <= count ? day : null;
    },
  );
  return (
    <div className="wedding-calendar">
      <span className="eyebrow">SAVE OUR DATE</span>
      <table aria-label={`Lịch tháng ${month} năm ${year}`}>
        <caption>
          Tháng {month < 10 ? `0${month}` : month}
          <span> / {year}</span>
        </caption>
        <thead>
          <tr>
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => (
              <th scope="col" key={day}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: cells.length / 7 }, (_, week) => (
            <tr key={week}>
              {cells.slice(week * 7, week * 7 + 7).map((day, i) => (
                <td key={i}>
                  {day && (
                    <span
                      className={
                        day === selected ? "wedding-day" : "calendar-day"
                      }
                      aria-label={
                        day === selected
                          ? `${day}/${month}/${year} — Ngày cưới của Quang Vượng và Thanh Tâm`
                          : undefined
                      }
                    >
                      {day}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="calendar-date-note">
        <Heart size={14} fill="currentColor" aria-hidden="true" /> {selected}.
        {String(month).padStart(2, "0")}.{year} · {config.timeLabel}
      </p>
      {config.timeTentative && (
        <p className="calendar-time-note">Giờ tổ chức dự kiến · Giờ Việt Nam</p>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
