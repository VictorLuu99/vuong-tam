import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Heart, Pause, Play } from "lucide-react";
import "./storybook.css";

export default function StoryBook({ chapters, preload = true, suspended = false, children }) {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const sectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sectionRef.current);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(preference.matches);
    const visibility = () => setPageVisible(!document.hidden);
    preference.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const lastPage = page === chapters.length - 1;
  const running = !lastPage && !paused && !reduced && visible && pageVisible && !suspended;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setPage((current) => current + 1),
      5000,
    );
    return () => clearTimeout(timer);
  }, [page, running]);
  function selectChapter(index) {
    setPage(index);
    setPaused(true);
  }
  return (
    <section ref={sectionRef} id="story" className="story-library section-pad">
      <div className="story-library-heading" data-reveal>
        <span className="eyebrow">OUR STORY · A LITTLE BOOK OF US</span>
        <h2>
          Hai người. Sáu chương.
          <br />
          <em>Một đời để viết tiếp.</em>
        </h2>
      </div>
      <nav className="chapter-navigation" aria-label="Chọn chương câu chuyện">
        {chapters.map((item, i) => (
          <button
            key={item.id}
            aria-current={i === page ? "page" : undefined}
            onClick={() => selectChapter(i)}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            {item.label}
            {i === page && running && (
              <i
                key={`${page}-${running}`}
                className="chapter-progress"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </nav>
      <div className="story-playback">
        {!reduced && (
          <button
            className="text-button"
            onClick={() => {
              if (lastPage) {
                setPage(0);
                setPaused(false);
              } else setPaused((p) => !p);
            }}
            aria-label={
              lastPage ? "Đọc lại câu chuyện" : paused ? "Tiếp tục tự chuyển chương" : "Tạm dừng tự chuyển chương"
            }
          >
            {paused || lastPage ? <Play size={14} /> : <Pause size={14} />}{" "}
            {lastPage ? "Đọc lại câu chuyện" : paused ? "Tiếp tục câu chuyện" : "Dừng lại để đọc"}
          </button>
        )}
        <span>
          {reduced
            ? "Chọn chương bạn muốn đọc"
            : lastPage ? "Chương cuối" : paused
              ? "Đang tạm dừng"
              : "Tự chuyển chương mỗi 5 giây"}
        </span>
      </div>
      <div className="story-book" data-reveal>
        <div className="book-image-stack">
          {chapters.map((chapter, i) => (
            <div
              key={chapter.id}
              className={`book-image ${i === page ? "chapter-active" : ""}`}
              aria-hidden={i !== page}
            >
              <img
                src={preload && i <= page + 1 ? chapter.photo.src : undefined}
                decoding="async"
                alt={chapter.photo.caption}
                style={{ objectPosition: chapter.photo.position }}
                loading="lazy"
              />
              <div className="book-image-shade" />
              <div className="book-image-quote">
                <Heart size={19} strokeWidth={1} />
                <p>“{chapter.quote}”</p>
              </div>
            </div>
          ))}
        </div>
        <div className="book-paper">
          <div className="book-chapter-stack">
            {chapters.map((chapter, i) => (
              <article
                key={chapter.id}
                className={`book-chapter ${i === page ? "chapter-active" : ""}`}
                aria-hidden={i !== page}
                inert={i !== page ? true : undefined}
                aria-label={`Chương ${i + 1}: ${chapter.label}`}
              >
                <span className="eyebrow">
                  CHƯƠNG {String(i + 1).padStart(2, "0")} /{" "}
                  {String(chapters.length).padStart(2, "0")}
                </span>
                <h3>{chapter.title}</h3>
                <p className="chapter-subtitle">{chapter.subtitle}</p>
                <div className="chapter-prose">
                  {chapter.paragraphs.map((text, j) => (
                    <p key={j}>{text}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="book-pagination">
            <button
              className="text-button"
              onClick={() =>
                selectChapter(
                  (page + chapters.length - 1) % chapters.length,
                )
              }
              aria-label="Chương trước"
            >
              <ArrowLeft size={16} />
              Trở lại
            </button>
            <span>
              {String(page + 1).padStart(2, "0")} /{" "}
              {String(chapters.length).padStart(2, "0")}
            </span>
            <button
              className="text-button"
              onClick={() => selectChapter((page + 1) % chapters.length)}
              aria-label="Chương tiếp theo"
            >
              Viết tiếp
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
