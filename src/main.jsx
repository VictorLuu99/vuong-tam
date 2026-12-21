import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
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
import Guestbook from "./Guestbook";
import AlbumViewer from "./AlbumViewer";
import { createVisitPhotos } from "./weddingPhotos";
import { storyChapters } from "./storyContent";
import { wedding } from "./content";
import StoryBook from "./StoryBook";
import "./style.css";
import { CatGuide, RoamingCat } from "./CatGuide";
import useAutoScroll from "./useAutoScroll";
import OpeningCurtain from "./OpeningCurtain";
import {
  AmbientCelebration,
  CelebrationCanvas,
  celebrate,
} from "./MotionEffects";
import { calendarData, fmtDate, fmtDay, fmtTime, invitationFor } from "./invitations";

const { host, hosts, families, names, location: venue, events } =
  invitationFor(wedding, window.location.pathname);
const ceremony = wedding.events.find(event => event.id === "ceremony");
const eventsFor = family => events.filter(event => event.family.id === family.id);
const scheduleLabel = event => hosts
  .map(family => `${family.label} ${fmtTime(event.times[family.id])}`)
  .join(" · ");
const initials = (name) => name.trim().split(/\s+/).at(-1)?.[0] || "♡";
function App() {
  const config = wedding;
  const [recipient] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("friend")?.trim() || params.get("group")?.trim() || "";
  });
  const greeting = recipient ? `Trân trọng kính mời ${recipient}` : "";
  const [introVisible, setIntroVisible] = useState(true);
  const finishIntro = useCallback(() => {
    setIntroVisible(false);
  }, []);
  useEffect(() => {
    if (introVisible) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector(".brand")?.focus({ preventScroll: true });
  }, [introVisible]);
  const [{ gallery, covers, chapters }] = useState(() => createVisitPhotos(storyChapters));
  const [galleryPage, setGalleryPage] = useState(0);
  const galleryPageSize = 10;
  const galleryPages = Math.ceil(gallery.length / galleryPageSize);
  const pageStart = galleryPage * galleryPageSize;
  const pagePhotos = gallery.slice(pageStart, pageStart + galleryPageSize);
  const fullPage = pagePhotos.length === galleryPageSize;
  const galleryGrid = useRef(null);
  useEffect(() => {
    if (introVisible || navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Warm only the first pair when the visitor approaches this page of the album.
      for (const item of gallery.slice(pageStart, pageStart + 2)) {
        const image = new Image();
        image.fetchPriority = "low";
        image.src = item.src;
      }
    }, { rootMargin: "500px 0px" });
    observer.observe(galleryGrid.current);
    return () => observer.disconnect();
  }, [gallery, pageStart, introVisible]);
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
  const [opening, setOpening] = useState(false);
  useAutoScroll(opening, !introVisible, effectsOn && !reducedMotion);
  const [menu, setMenu] = useState(false),
    [modal, setModal] = useState(null),
    [photo, setPhoto] = useState(0),
    [playing, setPlaying] = useState(false),
    [toast, setToast] = useState(""),
    [opened, setOpened] = useState(false);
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
    document.title = `${names.join(" & ")} — ${host?.label ?? "Một đời, bên nhau"}`;
  }, [config]);
  useEffect(() => {
    if (introVisible) return;
    const elements = [...document.querySelectorAll("[data-reveal]")];
    if (reducedMotion || !effectsOn) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }
    elements.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((child) =>
        child.hasAttribute("data-reveal"),
      );
      el.style.setProperty(
        "--reveal-delay",
        `${Math.min(siblings.indexOf(el) * 85, 255)}ms`,
      );
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -18px 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [introVisible, reducedMotion, effectsOn, galleryPage]);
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
  }, [modal]);
  const startMusic = useCallback(async () => {
    const player = audio.current;
    if (!player || !player.paused) return;
    player.volume = 0.6;
    try {
      await player.play();
    } catch (error) {
      if (error.name !== "AbortError") {
        setToast("Chưa phát được nhạc. Bạn chạm nút nhạc để thử lại nhé.");
      }
    }
  }, []);
  const openInvitation = useCallback(() => {
    setOpening(true);
    void startMusic();
  }, [startMusic]);
  function toggleMusic() {
    if (audio.current?.paused) void startMusic();
    else audio.current?.pause();
  }
  function calendar(family = host) {
    download(
      calendarData(family ? eventsFor(family) : events, names),
      `ngay-chung-minh${family ? "-" + family.id : ""}.ics`,
      "text/calendar",
    );
    notify("Đã tải lịch bữa cơm và lễ thành hôn về máy.");
  }
  function download(data, name, type) {
    const url = URL.createObjectURL(new Blob([data], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const giftFamily = hosts.find(
    (family) => modal === `gift-${family.id}`,
  );
  const monogram = names.map(initials).join("");
  const nav = [
    ["Câu chuyện", "#story"],
    ["Khoảnh khắc", "#moments"],
    ["Hai bên gia đình", "#celebration"],
  ];
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        inert={introVisible ? true : undefined}
      >
        Đến nội dung
      </a>
      <header
        className="header"
        inert={modal || introVisible ? true : undefined}
      >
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
            Gửi lời chúc <ArrowUpRight size={14} />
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
      <main id="main" inert={modal || introVisible ? true : undefined}>
        <section className="hero" aria-label="Lời mời cưới">
          <HeroSlideshow
            slides={covers}
            suspended={Boolean(modal) || introVisible || !effectsOn}
          />
          <div className="hero-shade" />
          <div className="hero-top">
            <span>A LITTLE MOMENT. A LIFETIME OF LOVE.</span>
            <span>EST. {ceremony.date.slice(0, 4)}</span>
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
            <p>{greeting || "Một lời mời nhỏ, cho ngày hạnh phúc thật lớn."}</p>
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
              {names[0]} <span>&</span> {names[1]}
              <small>
                {venue}
                {config.events.map(event => (
                  <React.Fragment key={event.id}>
                    <br />
                    {event.id === "meal" ? "Tiệc" : "Lễ"} · {fmtDay(event.date).slice(0, 5)}
                    {host && ` · ${fmtTime(event.times[host.id])}`}
                  </React.Fragment>
                ))}
              </small>
            </div>
            <CatGuide hero href="#story">Đọc chuyện chúng mình</CatGuide>
          </div>
          <span className="side-caption">CHAPTER ONE OF FOREVER</span>
        </section>
        <StoryBook chapters={chapters} preload={!introVisible} suspended={introVisible || Boolean(modal)}>
          <CatGuide href="#moments">Xem album cưới</CatGuide>
        </StoryBook>
        <section className="countdown section-pad">
          <span className="eyebrow" data-reveal>
            EVERY SECOND, CLOSER TO YOU
          </span>
          <h2 data-reveal>
            Đếm từng nhịp <em>yêu thương.</em>
          </h2>
          <Countdown />
          <WeddingCalendar />
          <button className="text-button" onClick={() => calendar()}>
            <CalendarDays size={16} /> Lưu lịch tiệc và lễ{" "}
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
          <div
            ref={galleryGrid}
            className={`gallery album-grid album-mosaic ${fullPage ? `mosaic-page-${galleryPage % 2}` : "album-partial"}`}
          >
            {pagePhotos.map((item, i) => (
              <button
                className="gallery-item"
                style={fullPage ? { gridArea: String.fromCharCode(97 + i) } : undefined}
                data-reveal
                key={item.id}
                onClick={() => {
                  setPhoto(pageStart + i);
                  setModal("gallery");
                }}
                aria-label={`Xem ảnh ${pageStart + i + 1}. ${item.caption}`}
              >
                <img
                  src={introVisible ? undefined : item.thumb}
                  decoding="async"
                  loading="lazy"
                  alt={item.caption}
                  style={{ objectPosition: item.position }}
                />
              </button>
            ))}
          </div>
          <div className="album-pagination" aria-label="Phân trang album">
            <p aria-live="polite">
              {pageStart + 1}–{pageStart + pagePhotos.length} / {gallery.length} khoảnh khắc
            </p>
            <div>
              <button
                className="icon-button"
                aria-label="Trang album trước"
                disabled={galleryPage === 0}
                onClick={() => setGalleryPage((p) => p - 1)}
              >
                <ChevronLeft size={20} />
              </button>
              <span>
                Trang {galleryPage + 1} / {galleryPages}
              </span>
              <button
                className="icon-button"
                aria-label="Trang album tiếp theo"
                disabled={galleryPage === galleryPages - 1}
                onClick={() => setGalleryPage((p) => p + 1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="gallery-footer">
            <span>Chạm vào ảnh rồi lướt ngang để xem album</span>
            <span className="handwritten">Little things, big love.</span>
          </div>
          <CatGuide href="#celebration">Xem lịch tiệc và lễ</CatGuide>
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
              Hai gia đình, <em>một niềm vui.</em>
            </h2>
            <p>
              Trân trọng kính mời {recipient || "quý khách"} đến dùng bữa cơm thân mật và chung vui trong lễ thành hôn của chúng mình.
            </p>
          </div>
          <div className="family-overview" data-reveal>
            {families.map(family => (
              <div key={family.id}>
                <span className="eyebrow">{family.label} · {family.id === "groom" ? "Chú rể" : "Cô dâu"}</span>
                <h3>{config[family.id]}</h3>
                {family.parents.map(parent => <p key={parent}>{parent}</p>)}
                <address>{family.address}</address>
              </div>
            ))}
          </div>
          <div className={`event-layout family-layout${host ? " single-host" : ""}`}>
            {hosts.map((family) => (
              <article
                className="event-card family-card"
                data-reveal
                key={family.id}
              >
                <Flower2 size={32} strokeWidth={1} />
                <span className="eyebrow">Tiệc cưới & lễ thành hôn</span>
                <h3>Tư gia {family.label.toLowerCase()}</h3>
                {eventsFor(family).map(event => (
                  <div className="occasion" key={event.id}>
                    <h4>{event.title}</h4>
                    <time dateTime={`${event.date}T${event.time}:00+07:00`}>
                      <strong>{fmtTime(event.time)}</strong>
                      {fmtDate(event.date)}
                    </time>
                    <p className="lunar-date">{event.lunarDate}</p>
                  </div>
                ))}
                <div className="family-address">
                  <MapPin size={19} strokeWidth={1} />
                  <p><a href={family.mapLink} target="_blank" rel="noreferrer">{family.address}</a></p>
                </div>
                <iframe
                  className="family-map"
                  title={`Bản đồ ${family.label.toLowerCase()}`}
                  src={family.mapEmbed}
                  width="600"
                  height="450"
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
                    Lưu lịch tiệc và lễ <CalendarDays size={16} />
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
          <CatGuide href="#rsvp">Gửi lời chúc</CatGuide>
        </section>
        <Guestbook />
        <footer>
          <div className="footer-top" data-reveal>
            <span className="eyebrow">AND SO, OUR FOREVER BEGINS.</span>
            <h2>
              {names[0]} <em>&</em> {names[1]}
            </h2>
            <p>Cảm ơn vì đã là một phần trong câu chuyện của chúng mình.</p>
            <Heart size={20} strokeWidth={1} />
          </div>
          <div className="footer-bottom">
            <span>MADE WITH LOVE · {ceremony.date.slice(0, 4)}</span>
            <button onClick={() => setModal("credits")}>Ảnh & âm nhạc</button>
            <a href="#">VỀ ĐẦU TRANG ↑</a>
          </div>
        </footer>
      </main>
      {!introVisible && !modal && !menu && effectsOn && !reducedMotion && <RoamingCat />}
      {introVisible && (
        <OpeningCurtain
          recipient={recipient}
          names={names}
          occasions={config.events}
          host={host}
          location={venue}
          reducedMotion={reducedMotion}
          opening={opening}
          onOpen={openInvitation}
          onComplete={finishIntro}
        />
      )}
      <audio
        ref={audio}
        src={config.music.src}
        loop
        autoPlay
        onLoadStart={(event) => { event.currentTarget.volume = 0.6; }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          notify("Không tải được bài hát. Bạn thử lại khi có kết nối nhé.");
        }}
      />
      <AmbientCelebration
        enabled={effectsOn && !reducedMotion && !introVisible}
      />
      <CelebrationCanvas
        enabled={effectsOn && !reducedMotion && !introVisible}
      />
      <div
        className="floating-tools"
        inert={modal || introVisible ? true : undefined}
      >
        {!reducedMotion && (
          <button
            className="effects-button"
            onClick={() => setEffectsOn((value) => !value)}
            aria-label={
              effectsOn ? "Tắt hiệu ứng và mèo dạo chơi" : "Bật hiệu ứng và mèo dạo chơi"
            }
            aria-pressed={effectsOn}
            title={
              effectsOn ? "Tắt hiệu ứng và mèo dạo chơi" : "Bật hiệu ứng và mèo dạo chơi"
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
              <AlbumViewer gallery={gallery} initialIndex={photo} motion={effectsOn && !reducedMotion} />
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
                  <span className="eyebrow">{greeting || "GỬI NGƯỜI THƯƠNG MẾN"}</span>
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
                    {names[0]}
                    <em>&</em>
                    {names[1]}
                  </h2>
                  <p>{greeting || "Trân trọng kính mời bạn"} đến dùng bữa cơm thân mật và dự lễ thành hôn cùng gia đình chúng mình.</p>
                  <div className="letter-schedule">
                    {config.events.map(event => (
                      <div key={event.id}>
                        <strong>{event.title}</strong>
                        <p>{fmtDate(event.date)}</p>
                        <p>{event.lunarDate}</p>
                        <p>{scheduleLabel(event)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="invitation-families">
                    {hosts.map(family => (
                      <div key={family.id}>
                        <span className="eyebrow">Tư gia {family.label.toLowerCase()}</span>
                        <p><a href={family.mapLink} target="_blank" rel="noreferrer">{family.address}</a></p>
                      </div>
                    ))}
                  </div>
                  <button
                    className="button dark"
                    onClick={() => {
                      setModal(null);
                      document
                        .querySelector("#rsvp")
                        .scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Gửi lời chúc <ArrowUpRight size={16} />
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
                  Ảnh cưới do Quang Vượng và Thanh Tâm cung cấp.
                </p>
                <p>
                  Nhạc cưới:{" "}
                  <a href={config.music.url} target="_blank" rel="noreferrer">
                    “{config.music.title}” — {config.music.artist}
                  </a>
                  , phát từ tệp MP3 do cô dâu, chú rể cung cấp.
                </p>
                <p>
                  Câu chuyện sẽ được bổ sung sau.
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
  const [{ active, previous }, setFrame] = useState({ active: 0, previous: null });
  const [requested, setRequested] = useState(0);
  const incomingImage = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const last = slides.length - 1;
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
  const running = active < last && !paused && !reduced && visible && pageVisible && !suspended;
  useEffect(() => {
    if (!running || requested !== active) return;
    const timer = setTimeout(() => setRequested(active + 1), 2750);
    return () => clearTimeout(timer);
  }, [active, requested, running]);

  useEffect(() => {
    if (active === requested) return;
    let cancelled = false;
    const image = incomingImage.current;
    async function showWhenReady() {
      try {
        await image.decode();
      } catch {
        if (cancelled) return;
        image.src = slides[requested].thumb;
        try {
          await image.decode();
        } catch {
          if (!cancelled) {
            if (requested < last) setRequested(requested + 1);
            else {
              setPaused(true);
              setRequested(active);
            }
          }
          return;
        }
      }
      if (!cancelled) setFrame({ active: requested, previous: active });
    }
    void showWhenReady();
    return () => { cancelled = true; };
  }, [active, requested, last, slides]);
  return (
    <div
      ref={root}
      className={`hero-slideshow ${running ? "is-running" : "is-paused"}`}
      role="group"
      aria-roledescription="trình chiếu"
      aria-label="Những khoảnh khắc của chúng mình"
    >
      <div className="hero-slides">
        {slides.map((slide, index) => {
          if (index !== active && index !== previous && index !== requested && (!running || index !== active + 1)) return null;
          return <div
            key={slide.src}
            className={`hero-slide ${index === active ? "is-active" : ""}`}
            aria-hidden={index !== active}
          >
            <img
              ref={index === requested ? incomingImage : undefined}
              src={slide.src}
              alt={slide.caption}
              fetchPriority={index === 0 ? "auto" : "low"}
              decoding="async"
              style={{
                "--position": slide.position,
                "--mobile-position": slide.position,
              }}
            />
          </div>;
        })}
      </div>
      <div className="slideshow-controls">
        <span className="slide-count" aria-live="off">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </span>
        <input
          className="slide-picker"
          type="range"
          min={1}
          max={slides.length}
          value={requested + 1}
          aria-label="Chọn ảnh bìa"
          aria-valuetext={`Ảnh ${requested + 1} trong ${slides.length}`}
          onChange={(event) => {
            setPaused(true);
            setRequested(Number(event.target.value) - 1);
          }}
        />
        {!reduced && (
          <button
            className="slideshow-toggle"
            aria-label={
              active === last ? "Phát lại ảnh bìa" : paused ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu"
            }
            onClick={() => {
              if (active === last) {
                setRequested(0);
                setPaused(false);
              } else setPaused((value) => !value);
            }}
          >
            {active === last || paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </div>
  );
}

function Countdown() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const next = events.find(event => event.start > now);
  if (!next) return null;
  const seconds = Math.ceil((next.start - now) / 1000);
  const remaining = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <>
      <p className="countdown-target">{next.title} · {next.family.label} · {fmtTime(next.time)} ngày {fmtDay(next.date)}</p>
      <div data-reveal className="countdown-digits" aria-label={`Đếm ngược đến ${next.title} ${next.family.label}`}>
        {remaining.map((n, i) => (
          <div key={i}>
            <span>{String(n).padStart(2, "0")}</span>
            <small>{["NGÀY", "GIỜ", "PHÚT", "GIÂY"][i]}</small>
          </div>
        ))}
      </div>
    </>
  );
}

function WeddingCalendar() {
  const [year, month] = ceremony.date.split("-").map(Number);
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = Array.from(
    { length: Math.ceil((offset + count) / 7) * 7 },
    (_, i) => {
      const day = i - offset + 1;
      return day > 0 && day <= count ? day : null;
    },
  );
  const byDay = new Map(wedding.events.map(event => [Number(event.date.slice(-2)), event]));
  return (
    <div className="wedding-calendar" data-reveal>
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
                      className={byDay.has(day) ? `wedding-day ${byDay.get(day).id}` : "calendar-day"}
                      aria-label={byDay.has(day) ? `${day}/${month}/${year} — ${byDay.get(day).title}` : undefined}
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
      {wedding.events.map(event => (
        <div key={event.id} className={event.id}>
          <p className="calendar-date-note">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            {fmtDay(event.date).slice(0, 5)} · {event.title}
          </p>
          <p className="calendar-time-note">
            {scheduleLabel(event)}
          </p>
        </div>
      ))}
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
if (window.location.pathname.replace(/\/$/, "") === "/admin") {
  import("./InvitationAdmin").then(({ default: InvitationAdmin }) => root.render(<InvitationAdmin />));
} else {
  root.render(<App />);
}
