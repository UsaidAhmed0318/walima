 "use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3,
  Copy, Crown, Gem, Languages, MapPin, MessageCircle, Music2, Pause,
  Phone, Play, X
} from "lucide-react";

const eventDate = new Date("2026-12-27T21:00:00+05:00");
const venue = "Four Season Banquet “C”, Johar Mor, Main Rashid Minhas Road, Karachi, Pakistan";
const contacts = [
  { name: "Muhammad Javed Khan", phone: "0300-2278306", wa: "923002278306" },
  { name: "Muhammad Jawad Khan", phone: "0336-2124770", wa: "923362124770" },
  { name: "Muhammad Jahangir Khan", phone: "0315-8734732", wa: "923158734732" },
];

const copy = {
  en: {
    pretitle: "VALIMA CELEBRATION · 2026",
    openEnvelope: "OPEN YOUR INVITATION",
    envelopeHint: "A little surprise is waiting inside",
    opening: "WITH LOVE & BLESSINGS",
    musicLabel: "VALIMA · SOFT PIANO",
    musicPlaying: "ORIGINAL GENTLE INSTRUMENTAL",
    musicPaused: "MUSIC PAUSED",
    musicError: "PLAY TO TRY AGAIN",
    playMusic: "PLAY MUSIC",
    pauseMusic: "PAUSE MUSIC",
    closeMusic: "STOP & CLOSE",
    cardKicker: "A FAMILY CELEBRATION",
    cardTitle: "Valima Invitation",
    couple: "JAHANGIR WEDS RAYYAN",
    scroll: "A NIGHT OF BLESSINGS & BEAUTIFUL BEGINNINGS",
    inviteEyebrow: "IN THE NAME OF ALLAH, THE MOST MERCIFUL",
    inviteTitle: "With immense joy",
    inviteText: "We are grateful to Allah Almighty for blessing us with the opportunity to celebrate the beautiful Sunnah of our beloved Prophet ﷺ. With hearts full of gratitude, we request the honour of your presence at the Valima reception of our beloved son.",
    walima: "The Valima Reception",
    hosted: "Hosted with love by",
    host: "Muhammad Javed Khan",
    request: "Your presence, prayers and good wishes will make this occasion truly unforgettable.",
    dateLabel: "THE DATE", timeLabel: "THE EVENING", venueLabel: "THE DESTINATION",
    date: "Sunday, 27 December 2026", gathering: "Gathering · 9:00 PM", dinner: "Dinner · 9:30 PM",
    venueName: "Four Season Banquet “C”", address: "Johar Mor, Main Rashid Minhas Road, Karachi",
    addCalendar: "SAVE THE DATE", directions: "GET DIRECTIONS", copyAddress: "COPY ADDRESS",
    copyFailed: "COPY FAILED — PLEASE TRY AGAIN",
    countdown: "COUNTING DOWN TO THE CELEBRATION",
    days: "DAYS", hours: "HOURS", minutes: "MINUTES", seconds: "SECONDS",
    family: "WITH WARM REGARDS", familyTitle: "The families await you",
    contact: "FOR ANY ASSISTANCE", rsvp: "KINDLY LET US KNOW", rsvpText: "We would be delighted to know if you can join us.",
    message: "SEND A MESSAGE", close: "CLOSE INVITATION",
    footer: "Some moments become memories. Some memories become forever.",
    footerSmall: "MADE WITH GRATITUDE · MUHAMMAD JAHANGIR KHAN",
    language: "اردو",
    program: "THE EVENING", programTitle: "A beautiful evening, shared together",
    program1: "Guest arrival", program2: "Dinner is served",
    familyNames: "With warm regards",
    locationNote: "We look forward to welcoming you and sharing this blessed evening together."
  },
  ur: {
    pretitle: "پُروقار دعوت نامہ · ۲۰۲۶",
    openEnvelope: "دعوت نامہ کھولیں",
    envelopeHint: "ایک خوبصورت تحفہ آپ کا منتظر ہے",
    opening: "محبت اور دعاؤں کے ساتھ",
    musicLabel: "نرم پیانو کی دھن",
    musicPlaying: "پُرسکون، اپنی دھن",
    musicPaused: "موسیقی رکی ہوئی ہے",
    musicError: "دوبارہ چلانے کے لیے پلے کریں",
    playMusic: "موسیقی چلائیں",
    pauseMusic: "موسیقی روکیں",
    closeMusic: "بند کریں",
    cardKicker: "خاندان کی خوشی",
    cardTitle: "دعوتِ ولیمہ",
    couple: "جہانگیر اور ریان",
    scroll: "برکتوں اور خوشیوں بھری ایک شام",
    inviteEyebrow: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
    inviteTitle: "نہایت مسرت کے ساتھ",
    inviteText: "ہم اللہ رب العزت کے شکر گزار ہیں کہ اس نے ہمیں اپنے نبی ﷺ کی سنت کو پورا کرنے کی توفیق دی۔ اپنے پیارے بیٹے کی دعوتِ ولیمہ کے اس پُرمسرت موقع پر آپ کی شرکت ہمارے لیے باعثِ اعزاز ہوگی۔",
    walima: "دعوتِ ولیمہ",
    hosted: "زیرِ اہتمام",
    host: "عزیزم محمد جاوید خان",
    request: "آپ سے ملتمس ہیں کہ ان خوشگوار لمحوں میں آپ ہمارے ساتھ دعاؤں اور محبتوں میں شریک ہوں۔",
    dateLabel: "تاریخ", timeLabel: "تقریب کا وقت", venueLabel: "مقام",
    date: "اتوار، ۲۷ دسمبر ۲۰۲۶", gathering: "اجتماع · رات ۹:۰۰ بجے", dinner: "عشائیہ · رات ۹:۳۰ بجے",
    venueName: "فور سیزن بینکوئٹ “C”", address: "جوہر موڑ، مین راشد منہاس روڈ، کراچی",
    addCalendar: "کیلنڈر میں شامل کریں", directions: "راستہ دیکھیں", copyAddress: "پتہ کاپی کریں",
    copyFailed: "کاپی نہیں ہو سکا، دوبارہ کوشش کریں",
    countdown: "تقریب شروع ہونے میں باقی وقت",
    days: "دن", hours: "گھنٹے", minutes: "منٹ", seconds: "سیکنڈ",
    family: "نیک تمناؤں کے ساتھ", familyTitle: "آپ کے منتظر",
    contact: "رابطے کے لیے", rsvp: "اپنی آمد سے آگاہ فرمائیں", rsvpText: "آپ کی آمد ہمارے لیے باعثِ مسرت ہوگی۔",
    message: "پیغام بھیجیں", close: "دعوت نامہ بند کریں",
    footer: "کچھ لمحات یاد بن جاتے ہیں، اور کچھ یادیں ہمیشہ کے لیے۔",
    footerSmall: "دعاؤں اور محبتوں کے ساتھ · محمد جہانگیر خان",
    language: "English",
    program: "تقریب کا شیڈول", programTitle: "ایک خوبصورت شام، سب کے نام",
    program1: "مہمانوں کی آمد", program2: "عشائیہ",
    familyNames: "متمنی شرکت",
    locationNote: "ہم اس بابرکت شام میں آپ کی آمد اور میزبانی کے منتظر ہیں۔"
  }
};

export default function Home() {
  const musicRef = useRef<HTMLAudioElement>(null);
  const [introStage, setIntroStage] = useState<"curtain" | "envelope" | "opening">("curtain");
  const [revealed, setRevealed] = useState(false);
  const [musicVisible, setMusicVisible] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [lang, setLang] = useState<"en" | "ur">("en");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [count, setCount] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const t = copy[lang];
  const ur = lang === "ur";

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, eventDate.getTime() - Date.now());
      setCount({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("invitation-open", revealed);
    document.body.classList.toggle("curtains-open", introStage !== "curtain");
  }, [introStage, revealed]);

  useEffect(() => {
    const audio = musicRef.current;
    return () => {
      document.body.classList.remove("invitation-open", "curtains-open");
      audio?.pause();
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroStage("envelope"), 350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!showContacts) return;

    const previousFocus = document.activeElement;
    document.querySelector<HTMLButtonElement>(".modal-close")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowContacts(false);
        return;
      }

      if (event.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLElement>(
          ".modal-panel button:not(:disabled), .modal-panel a[href]"
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [showContacts]);

  const mapUrl = useMemo(() => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venue), []);

  async function copyVenue() {
    try {
      await navigator.clipboard.writeText(venue);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy the venue address.", error);
      setCopied(false);
      setCopyFailed(true);
    }
  }

  function toggleMusic() {
    const audio = musicRef.current;
    if (!audio) {
      setMusicError(true);
      return;
    }

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setMusicError(false);
    audio.volume = 0.24;
    void audio.play().catch((error: unknown) => {
      console.error("Unable to play the Valima instrumental.", error);
      setMusicError(true);
    });
  }

  function closeMusic() {
    musicRef.current?.pause();
    setMusicPlaying(false);
    setMusicVisible(false);
  }

  function saveDate() {
    const timestamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Valima Invitation//EN",
      "BEGIN:VEVENT", "UID:walima-jahangir-rayyan-20261227@example.com",
      `DTSTAMP:${timestamp}`, "DTSTART:20261227T160000Z",
      "DTEND:20261227T183000Z",
      "SUMMARY:Valima Reception - Jahangir Weds Rayyan",
      "LOCATION:Four Season Banquet C, Johar Mor, Karachi",
      "DESCRIPTION:Gathering at 9:00 PM. Dinner at 9:30 PM.",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = "muhammad-jahangir-khan-valima.ics"; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function revealInvitation() {
    if (introStage !== "envelope") return;
    setMusicVisible(true);
    toggleMusic();
    setIntroStage("opening");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      setRevealed(true);
      window.setTimeout(() => document.getElementById("invitation")?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth"
      }), reduceMotion ? 0 : 500);
    }, reduceMotion ? 100 : 1800);
  }

  return (
    <main className={`royal-site ${ur ? "urdu-mode" : ""}`} lang={lang}>
      <div className="noise" />
      {!revealed && (
        <section className="gate" aria-label="Welcome to the Valima invitation">
          <div className="gate-stars"><span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span></div>
          <div className={`gate-frame ${introStage === "opening" ? "is-opening" : ""}`}>
            <div className="gate-arch">
              <div className={`arch-inner intro-panel intro-${introStage}`}>
                <div className="intro-brand"><Crown size={17} strokeWidth={1.2} /><span>J<span>&</span>R</span></div>
                <Ornament />
                <p className="gate-kicker">{t.pretitle}</p>
                <h1 className={ur ? "urdu" : ""}>{ur ? "دعوتِ ولیمہ" : "Valima Invitation"}</h1>
                <p className={`gate-name ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.couple}</p>
                <div className="gate-date">27 · 12 · 2026 <span>✧</span> KARACHI</div>
                <button
                  className={`envelope-trigger ${introStage === "opening" ? "is-opening" : ""}`}
                  onClick={revealInvitation}
                  disabled={introStage !== "envelope"}
                  aria-label={introStage === "opening" ? t.opening : t.openEnvelope}
                >
                  <span className="envelope-art" aria-hidden="true">
                    <span className="envelope-letter">
                      <span className="envelope-letter-mark">J<span>&</span>R</span>
                      <span className={`envelope-letter-title ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.cardTitle}</span>
                      <span className="envelope-letter-date">27 · 12 · 2026</span>
                    </span>
                    <span className="envelope-pocket" />
                    <span className="envelope-flap" />
                    <span className="envelope-seal"><Crown size={17} strokeWidth={1.2} /></span>
                  </span>
                  <span className="envelope-action">
                    <Gem size={15} />
                    <span>{introStage === "opening" ? t.opening : t.openEnvelope}</span>
                    <ArrowUpRight size={15} />
                  </span>
                </button>
                <p className="envelope-hint">{introStage === "opening" ? "✦  ✧  ✦" : t.envelopeHint}</p>
              </div>
            </div>
          </div>
          <div className="gate-side gate-side-left">A MOMENT OF GRACE <span>✦</span> A MEMORY FOREVER</div>
          <div className="gate-side gate-side-right">WITH LOVE & GRATITUDE <span>✦</span> 2026</div>
          <div className="gate-foot"><span>WITH LOVE & GRATITUDE</span><span>✧</span><span>KARACHI · 2026</span></div>
          <div className="curtain curtain-left"><div className="curtain-pattern" /></div>
          <div className="curtain curtain-right"><div className="curtain-pattern" /></div>
          <div className="gate-vignette" />
          {introStage === "opening" && <div className="fireworks" aria-hidden="true">
            <span className="firework-burst burst-one" />
            <span className="firework-burst burst-two" />
            <span className="firework-burst burst-three" />
            <span className="firework-burst burst-four" />
          </div>}
        </section>
      )}

      <div className={`reveal-stage ${revealed ? "is-revealed" : ""}`} aria-hidden={!revealed}>
        <section className="main-hero" id="top">
          <div className="hero-ornament hero-ornament-a"><Ornament /></div>
          <div className="hero-ornament hero-ornament-b"><Ornament /></div>
          <div className="hero-halo" />
          <div className="hero-content">
            <p className="gold-eyebrow"><span /> {t.pretitle} <span /></p>
            <p className="hero-bismillah urdu" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            <p className="hero-small">{t.scroll}</p>
            <h2 className={ur ? "urdu hero-urdu-title" : ""}>{ur ? "دعوتِ ولیمہ" : <>The Valima<span className="gold-period">.</span></>}</h2>
            <div className="hero-name urdu" dir="rtl">محمد جہانگیر خان</div>
            <p className="hero-name-latin">{t.couple}</p>
            <div className="hero-date-line"><span /> SUNDAY <b>27</b> DECEMBER 2026 <span /></div>
            <a className="discover-link" href="#invitation">{ur ? "دعوت کی تفصیل" : "DISCOVER THE INVITATION"} <ChevronDown size={14} /></a>
          </div>
          <div className="hero-bottom"><span>FAMILY · FAITH · FOREVER</span><span>✧</span><span>KARACHI, PAKISTAN</span></div>
        </section>

        <section className="invitation-section" id="invitation">
          <div className="section-label"><span>01</span><i /> {ur ? "دعوت نامہ" : "THE INVITATION"} <i /></div>
          <div className="invitation-layout">
            <div className="invitation-copy">
              <p className="gold-eyebrow">{t.inviteEyebrow}</p>
              <h2 className={ur ? "urdu" : ""}>{t.inviteTitle}<em>.</em></h2>
              <p className={`invitation-paragraph ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.inviteText}</p>
              <div className="host-signature">
                <span className="host-label">{t.hosted}</span>
                <strong className="urdu" dir="rtl">{t.host}</strong>
                <span className="signature-line" />
              </div>
              <p className={`invitation-request ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.request}</p>
            </div>
            <div className="invitation-art">
              <div className="art-shadow" />
              <div className="art-card">
                <div className="art-card-inner">
                  <div className="art-corner corner-tl" /><div className="art-corner corner-tr" />
                  <div className="art-corner corner-bl" /><div className="art-corner corner-br" />
                  <div className="art-crest">J<span>&</span>R</div>
                  <p className="art-kicker">{t.cardKicker}</p>
                  <Ornament />
                  <p className="art-bismillah urdu" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
                  <div className="art-flourish">❧</div>
                  <h3 className={ur ? "urdu" : ""} dir={ur ? "rtl" : "ltr"}>{t.cardTitle}</h3>
                  <p className={`art-person ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.couple}</p>
                  <div className="art-rule"><span>✦</span></div>
                  <p className={`art-details ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.date}</p>
                  <p className={`art-details ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.gathering}</p>
                  <p className={`art-details ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.dinner}</p>
                  <div className="art-bottom"><Ornament /></div>
                </div>
              </div>
              <div className="floating-seal"><Crown size={22} /><span>WITH<br/>BLESSINGS</span></div>
            </div>
          </div>
        </section>

        <section className="count-section">
          <div className="count-top"><span>✧</span><p>{t.countdown}</p><span>✧</span></div>
          <div className="countdown">
            {([[t.days, count.days], [t.hours, count.hours], [t.minutes, count.minutes], [t.seconds, count.seconds]] as const).map(([label, value]) =>
              <div className="count-item" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
            )}
          </div>
          <p className="count-date urdu" dir="rtl">۲۷ دسمبر ۲۰۲۶ · اتوار</p>
        </section>

        <section className="details-section" id="details">
          <div className="section-label"><span>02</span><i /> {ur ? "تقریب کی تفصیلات" : "THE CELEBRATION"} <i /></div>
          <div className="details-heading">
            <p className="gold-eyebrow">{ur ? "اپنی ڈائری میں محفوظ کرلیں" : "KINDLY RESERVE THE EVENING"}</p>
            <h2 className={ur ? "urdu" : ""}>{ur ? "ایک یادگار شام" : "An Evening to Remember"}<em>.</em></h2>
          </div>
          <div className="details-grid">
            <DetailCard icon={<CalendarDays />} label={t.dateLabel} title={t.date} sub="SUNDAY · 27.12.2026" />
            <DetailCard icon={<Clock3 />} label={t.timeLabel} title={t.gathering} sub={t.dinner} />
            <DetailCard icon={<MapPin />} label={t.venueLabel} title={t.venueName} sub={t.address} />
          </div>
          <div className="schedule">
            <div className="schedule-title"><span>THE PROGRAMME</span><i /></div>
            <div className="schedule-row"><span className="schedule-time">09:00 <small>PM</small></span><span className="schedule-dot" /><span className="schedule-name">{t.program1}</span><span className="schedule-line" /></div>
            <div className="schedule-row"><span className="schedule-time">09:30 <small>PM</small></span><span className="schedule-dot" /><span className="schedule-name">{t.program2}</span><span className="schedule-line" /></div>
          </div>
          <button className="gold-button" onClick={saveDate}><CalendarDays size={16} /> {t.addCalendar}</button>
        </section>

        <section className="venue-section">
          <div className="venue-visual">
            <div className="venue-visual-inner">
              <div className="venue-orbit orbit-one" /><div className="venue-orbit orbit-two" />
              <div className="venue-crown"><Crown size={38} strokeWidth={1} /></div>
              <div className="venue-monogram">W<span>✦</span></div>
              <p>FOUR SEASON</p><strong>BANQUET “C”</strong><small>KARACHI · PAKISTAN</small>
            </div>
            <div className="venue-number">03</div>
          </div>
          <div className="venue-copy">
            <div className="section-label"><span>03</span><i /> {ur ? "مقام" : "THE DESTINATION"}</div>
            <p className="gold-eyebrow">{ur ? "آپ کی آمد کے منتظر" : "WE WILL BE HONOURED BY YOUR PRESENCE"}</p>
            <h2 className={ur ? "urdu" : ""}>{ur ? "آپ کی منزل" : <>A beautiful place<br/><em>for a beautiful evening.</em></>}</h2>
            <p className={`venue-description ${ur ? "urdu" : ""}`} dir={ur ? "rtl" : "ltr"}>{t.locationNote}</p>
            <div className="venue-address"><MapPin size={18}/><span><strong>{t.venueName}</strong><small>{t.address}</small></span></div>
            <div className="venue-buttons">
              <a href={mapUrl} target="_blank" rel="noreferrer" className="gold-button">{t.directions} <ArrowUpRight size={15}/></a>
              <button className="outline-button" onClick={copyVenue}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? (ur ? "کاپی ہوگیا" : "COPIED") : copyFailed ? t.copyFailed : t.copyAddress}</button>
            </div>
          </div>
        </section>

        <section className="family-section">
          <div className="section-label"><span>04</span><i /> {t.family} <i /></div>
          <div className="family-heading">
            <p className="gold-eyebrow">{ur ? "آپ کی شرکت ہمارے لیے اعزاز ہے" : "YOUR PRESENCE IS OUR GREATEST GIFT"}</p>
            <h2 className={ur ? "urdu" : ""}>{t.familyTitle}<em>.</em></h2>
            <p className="urdu family-waiting" dir="rtl">چشم براہ</p>
          </div>
          <div className="family-card">
            <div className="family-card-top"><Ornament/><span>{t.contact}</span><Ornament/></div>
            {contacts.map((person) => <div className="contact-line" key={person.phone}>
              <div className="contact-person"><strong>{person.name}</strong><span>{person.phone}</span></div>
              <a href={`https://wa.me/${person.wa}?text=${encodeURIComponent("Assalam-o-Alaikum, regarding the Valima invitation.")}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${person.name}`}><MessageCircle size={17}/></a>
            </div>)}
            <div className="family-card-bottom">
              <p className="urdu" dir="rtl">متمنی شرکت</p>
              <p className="urdu" dir="rtl">بیگم محمد جاوید خان</p>
              <p className="urdu" dir="rtl">بیگم محمد جواد خان</p>
              <p className="urdu" dir="rtl">والدہ خانہ</p>
            </div>
          </div>
          <div className="rsvp-block">
            <div><span>{t.rsvp}</span><p>{t.rsvpText}</p></div>
            <button onClick={() => setShowContacts(true)}>{t.message} <ArrowUpRight size={15}/></button>
          </div>
        </section>

        <footer className="royal-footer">
          <div className="footer-ornament"><Ornament/></div>
          <div className="footer-seal">J<span>&</span>R</div>
          <p className="footer-urdu urdu" dir="rtl">آپ کی آمد ہمارے لیے باعثِ خوشی ہوگی</p>
          <h2 className={ur ? "urdu" : ""}>{t.footer}</h2>
          <div className="footer-date">27 <i/> 12 <i/> 2026</div>
          <p className="footer-small">{t.footerSmall}</p>
        </footer>
      </div>

      <div className="utility-dock">
        <button onClick={() => setLang(ur ? "en" : "ur")} aria-label="Change language"><Languages size={16}/></button>
        <a href="#top" aria-label="Back to top"><ArrowDown size={16}/></a>
      </div>

      {showContacts && <div className="contact-modal" role="dialog" aria-modal="true" aria-label="Contact family">
        <button className="modal-backdrop" onClick={() => setShowContacts(false)} aria-hidden="true" tabIndex={-1} />
        <div className="modal-panel">
          <button className="modal-close" onClick={() => setShowContacts(false)} aria-label="Close"><X size={18}/></button>
          <Crown className="modal-crown" size={28}/>
          <p className="gold-eyebrow">{t.contact}</p>
          <h3>{ur ? "ہم سے رابطہ کریں" : "We are here to help."}</h3>
          {contacts.map(person => <a className="modal-contact" key={person.phone} href={`https://wa.me/${person.wa}`} target="_blank" rel="noreferrer"><span>{person.name}<small>{person.phone}</small></span><Phone size={16}/></a>)}
        </div>
      </div>}

      <audio
        className="ambient-audio"
        ref={musicRef}
        src="/audio/walima-piano.wav"
        loop
        preload="none"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
        onError={() => setMusicError(true)}
      />
      {musicVisible && <aside className={`music-player ${musicPlaying ? "is-playing" : ""}`} aria-label={t.musicLabel}>
        <div className="music-player-heading">
          <div className="music-player-track">
            <Music2 size={17} aria-hidden="true"/>
            <span>{t.musicLabel}<small aria-live="polite">{musicError ? t.musicError : musicPlaying ? t.musicPlaying : t.musicPaused}</small></span>
            <span className="music-equalizer" aria-hidden="true"><i/><i/><i/></span>
          </div>
          <div className="music-player-actions">
            <button onClick={toggleMusic} aria-label={musicPlaying ? t.pauseMusic : t.playMusic} aria-pressed={musicPlaying}>
              {musicPlaying ? <Pause size={15}/> : <Play size={15}/>}
            </button>
            <button onClick={closeMusic} aria-label={t.closeMusic}><X size={15}/></button>
          </div>
        </div>
      </aside>}
    </main>
  );
}

function DetailCard({ icon, label, title, sub }: { icon: React.ReactNode; label: string; title: string; sub: string }) {
  return <article className="detail-card"><div className="detail-icon">{icon}</div><span className="detail-label">{label}</span><strong>{title}</strong><small>{sub}</small><div className="detail-corner">✦</div></article>;
}

function Ornament() {
  return <svg className="ornament-svg" viewBox="0 0 180 74" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1">
      <path d="M90 70C90 47 72 31 45 37C58 17 77 18 90 38C103 18 122 17 135 37C108 31 90 47 90 70Z"/>
      <path d="M90 65C90 42 90 22 90 5M90 35C74 8 56 8 40 15C54 29 72 35 90 35ZM90 35C106 8 124 8 140 15C126 29 108 35 90 35Z"/>
      <path d="M90 5C84 16 84 23 90 31C96 23 96 16 90 5Z"/>
      <circle cx="90" cy="42" r="3"/><path d="M25 47C42 42 55 45 64 55M155 47C138 42 125 45 116 55"/>
    </g>
  </svg>;
}
