import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const PlatformIcon = ({ type, url }) => {
  const sources = {
    spotify: "/spotify-162-svgrepo-com.svg",
    soundcloud: "/soundcloud-svgrepo-com.svg",
    apple: "/apple-logo-svgrepo-com.svg",
    youtube: "/youtube-168-svgrepo-com.svg"
  };
  const icon = <img src={sources[type]} alt={type} className="platform-icon" />;

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex' }}>
        {icon}
      </a>
    );
  }
  return icon;
};

const TrackItem = ({ index, name, duration, links }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const showTimerRef = useRef(null);
  const hideTimerRef = useRef(null);

  const handleMouseEnter = () => {
    // Clear any pending hide timer to stay visible
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);

    // If not showing yet, start the 1-second delay timer
    if (!showTooltip) {
      showTimerRef.current = setTimeout(() => {
        setShowTooltip(true);
      }, 1000);
    }
  };

  const handleMouseLeave = () => {
    // Clear the pending show timer if we leave before it triggers
    if (showTimerRef.current) clearTimeout(showTimerRef.current);

    // After leaving, wait 200ms before hiding (buffer to allow moving to tooltip)
    hideTimerRef.current = setTimeout(() => {
      setShowTooltip(false);
    }, 200);
  };

  return (
    <div className="track-row">
      <div
        className="track-name-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span className="track-name-text">{index + 1}. {name}</span>
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              className="platforms-tooltip"
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.9 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <PlatformIcon type="spotify" url={links?.spotify} />
              <PlatformIcon type="soundcloud" url={links?.soundcloud} />
              <PlatformIcon type="apple" url={links?.apple} />
              {links?.youtube && <PlatformIcon type="youtube" url={links?.youtube} />}
              <div className="tooltip-arrow"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className="duration">{duration}</span>
    </div>
  );
};

const TimelineItem = ({ year, title, type, tracks }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const isAlbum = type === "STUDIO ALBUM" || type === "EXTENDED PLAY";
  // Reveal approx 3 tracks for albums (100px) or 1 for singles (30px)
  const peekHeight = isAlbum ? 100 : 30;

  return (
    <div
      className="timeline-row-container"
      style={{
        cursor: 'pointer',
        zIndex: (isHovered || isExpanded) ? 100 : 1,
        position: 'relative'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="timeline-row" style={{ position: 'relative', zIndex: 1 }}>
        <span className="year">{year}</span>
        <span className="title">{title}</span>
        <span className="type tracked-wide">{type}</span>
      </div>

      <motion.div
        className="tracklist-peek"
        initial={false}
        animate={{
          height: isExpanded ? "auto" : (isHovered ? `${peekHeight}px` : 0),
          opacity: (isHovered || isExpanded) ? 1 : 0,
          marginBottom: (isHovered || isExpanded) ? "2rem" : 0
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          boxSizing: "content-box",
          paddingTop: "100px",
          marginTop: "-100px",
          overflow: (isHovered || isExpanded) ? "visible" : "hidden",
          position: "relative",
          zIndex: 2,
          pointerEvents: (isHovered || isExpanded) ? "auto" : "none",
          WebkitMaskImage: (isHovered && !isExpanded)
            ? "linear-gradient(to bottom, black 0%, black calc(100% - 40px), transparent 100%)"
            : "none",
          maskImage: (isHovered && !isExpanded)
            ? "linear-gradient(to bottom, black 0%, black calc(100% - 40px), transparent 100%)"
            : "none"
        }}
      >
        <div className="tracklist-inner">
          {tracks.map((track, idx) => (
            <TrackItem key={idx} index={idx} name={track.name} duration={track.duration} links={track.links} />
          ))}
        </div>
      </motion.div>
      <AnimatePresence>
        {isHovered && !isExpanded && tracks.length > (isAlbum ? 3 : 1) && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 0.4, y: 0 }}
            exit={{ opacity: 0 }}
            className="expand-indicator"
            style={{
              position: "absolute",
              bottom: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "var(--font-mono)",
              fontSize: "1rem",
              letterSpacing: "4px",
              pointerEvents: "none",
              zIndex: 20
            }}
          >
            ...
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Home() {
  const heroRef = useRef(null);
  const bioRef = useRef(null);
  const leftBadgeRef = useRef(null);
  const rightNavRef = useRef(null);
  const rightNavPillRef = useRef(null);

  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const [isNavSticky, setIsNavSticky] = useState(false);

  // Typing animation
  const heroTitle = "Welcome to Drew Beck";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let i = 0;
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setTypedText(heroTitle.slice(0, i));
        if (i >= heroTitle.length) clearInterval(interval);
      }, 120);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(delay);
  }, []);

  // Framer Motion Scroll Handling
  const { scrollY } = useScroll();

  // Using raw scrollY for 1:1 responsiveness as per user feedback
  const responsiveScrollY = scrollY;



  // Hero Content
  const heroOpacity = useTransform(responsiveScrollY, [0, 600], [1, 0]);
  const heroY = useTransform(responsiveScrollY, [0, 600], [0, 150]);

  // Portrait Backdrop Transition — starts immediately on scroll
  // Phase 1 (0→800): blob grows via scale
  // Phase 2 (800→1200): corners fill in from rounded → rectangle
  const portraitScale = useTransform(responsiveScrollY, [0, 800, 1200], [1, 2.2, 2.5]);
  const blurValue = useTransform(responsiveScrollY, [0, 800, 1200], [0, 8, 15]);

  // Cross-fade between blob layer and rectangle layer for seamless transition
  // Blob layer fades out as rect layer fades in (750 → 1050 overlap window)
  const blobLayerOpacity = useTransform(responsiveScrollY, [700, 1050], [1, 0]);
  const rectLayerOpacity = useTransform(responsiveScrollY, [700, 1050], [0, 1]);

  // Rectangle layer: corner-radius shrinks from 45% → 0% as it fades in
  const rectBorderRadius = useTransform(responsiveScrollY, (s) => {
    const progress = Math.min(Math.max((s - 700) / 500, 0), 1);
    const eased = 1 - Math.pow(1 - progress, 2); // Smooth ease-out
    return `${Math.round(45 * (1 - eased))}%`;
  });

  const grayscaleValue = useTransform(responsiveScrollY, [0, 400], [100, 0]);

  // Combine filters into a single motion value
  const portraitFilter = useTransform(
    [blurValue, grayscaleValue],
    ([blur, grayscale]) => `grayscale(${grayscale}%) blur(${blur}px)`
  );

  // Liquid Drops
  const dropYSpeeds = [-0.6, 0.4, -0.9, 0.3];
  const dropRotates = [0.1, -0.3, 0.7, 0.1];
  const dropsY = dropYSpeeds.map(speed => useTransform(responsiveScrollY, s => s * speed));
  const dropsRotate = dropRotates.map(rot => useTransform(responsiveScrollY, s => s * rot));



  useEffect(() => {
    const handleScroll = () => {
      if (bioRef.current) {
        setIsNavSticky(bioRef.current.getBoundingClientRect().top <= 0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsHeroVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => { if (heroRef.current) observer.unobserve(heroRef.current); };
  }, []);

  const discography = [
    {
      year: "2022",
      title: "A DAY ON TOUR",
      type: "SINGLE",
      tracks: [{
        name: "A Day on Tour",
        duration: "3:42",
        links: {
          soundcloud: "https://soundcloud.com/drewbeckmusic/a-day-on-tour",
          apple: "https://music.apple.com/us/album/a-day-on-tour/1618682828?i=1618682836",
          spotify: "https://open.spotify.com/track/1MJpUGvIOi8J1DNNa0GfmU?si=1d8b169369a847f6",
          youtube: "https://www.youtube.com/watch?v=BcA7qxWHFCg&list=OLAK5uy_ls2MpRXGxqZ2OT8wI6mdATdTZp9iUKARU"
        }
      }]
    },
    {
      year: "2021",
      title: "PEACE AND FLOWERS (EP)",
      type: "EXTENDED PLAY",
      tracks: [
        {
          name: "Peace and Flowers",
          duration: "3:23",
          links: {
            soundcloud: "https://soundcloud.com/drewbeckmusic/peace-and-flowers-master-2021",
            apple: "https://music.apple.com/us/album/peace-and-flowers/1554718445?i=1554718686",
            spotify: "https://open.spotify.com/track/2Ljh2sCXuKCg7bc3iwjPl7?si=863b232c75fe47b9",
            youtube: "https://www.youtube.com/watch?v=0z7lxuPXC-8"
          }
        },
        {
          name: "I Love Every Breath She Takes",
          duration: "2:54",
          links: {
            soundcloud: "https://soundcloud.com/drewbeckmusic/i-love-every-breath-she-takes",
            apple: "https://music.apple.com/us/album/i-love-every-breath-she-takes/1554718445?i=1554718689",
            spotify: "https://open.spotify.com/track/0jjk31vAJY2GNsZqF4iCz7?si=721814778b3d430d"
          }
        },
        {
          name: "I Need You",
          duration: "3:38",
          links: {
            soundcloud: "https://soundcloud.com/drewbeckmusic/i-need-you-master-2021",
            apple: "https://music.apple.com/us/album/i-need-you/1554718445?i=1554718692",
            spotify: "https://open.spotify.com/track/78iwar4YyQitxP58Atvsns?si=0b600d1b21414e1b"
          }
        },
        {
          name: "Hunting for a Miracle",
          duration: "3:53",
          links: {
            soundcloud: "https://soundcloud.com/drewbeckmusic/hunting-for-a-miracle",
            apple: "https://music.apple.com/us/album/hunting-for-a-miracle/1554718445?i=1554718694",
            spotify: "https://open.spotify.com/track/2pzk4lBfSfP4voXm1NvzyJ?si=ae3f442e8c2e4352",
            youtube: "https://www.youtube.com/watch?v=5hz11q_IITE"
          }
        }
      ]
    },
    {
      year: "2021",
      title: "MODERN MAN",
      type: "SINGLE",
      tracks: [{
        name: "Modern Man",
        duration: "4:01",
        links: {
          soundcloud: "https://soundcloud.com/drewbeckmusic/modern-man",
          apple: "https://music.apple.com/us/album/modern-man/1573718564?i=1573718578",
          spotify: "https://open.spotify.com/track/7p5oXYmMDTiGAcFxGnMYvv?si=d30838d0702a4363",
          youtube: "https://www.youtube.com/watch?v=n4qhDSOnAwQ"
        }
      }]
    },
    {
      year: "2021",
      title: "SUMMER'S END",
      type: "SINGLE",
      tracks: [{
        name: "Summer's End",
        duration: "3:15",
        links: {
          soundcloud: "https://soundcloud.com/drewbeckmusic/summers-end",
          apple: "https://music.apple.com/us/album/summers-end/1586092398?i=1586092507",
          spotify: "https://open.spotify.com/track/1QA5dFCzrXHE2GYHlwQ1Fc?si=8a3face387494387",
          youtube: "https://www.youtube.com/watch?v=BoJK8UV7N_4"
        }
      }]
    },
    {
      year: "2021",
      title: "CHRISTMASTIME IS HAPPENING",
      type: "SINGLE",
      tracks: [{
        name: "Christmastime Is Happening",
        duration: "2:58",
        links: {
          soundcloud: "https://soundcloud.com/drewbeckmusic/christmastime-is-happening",
          apple: "https://music.apple.com/us/album/christmastime-is-happening/1599942075?i=1599942076",
          spotify: "https://open.spotify.com/track/5fUVX2LhNig7kCa8TUGtVO?si=b24b9dc5d87d4ba0",
          youtube: "https://www.youtube.com/watch?v=BiLURoNNC2c"
        }
      }]
    },
    {
      year: "2020",
      title: "FRIEND",
      type: "SINGLE",
      tracks: [{
        name: "Friend",
        duration: "3:45",
        links: {
          soundcloud: "https://soundcloud.com/drewbeckmusic/friend",
          apple: "https://music.apple.com/us/album/friend/1545539866?i=1545539867",
          spotify: "https://open.spotify.com/track/3QLLSmdqSJAPF2aYFQrTnW?si=d5360cf948fb40c1",
          youtube: "https://www.youtube.com/watch?v=WrrirHQtLNc"
        }
      }]
    },
    {
      year: "2013",
      title: "FALSE EVIDENCE APPEARING REAL",
      type: "STUDIO ALBUM",
      tracks: [
        { name: "What I've Planned", duration: "2:34", links: { spotify: "https://open.spotify.com/track/2tmTWuT85D3tMWhRbkUHRn?si=7272d3a40fc94404", soundcloud: "https://soundcloud.com/drewbeckmusic/what-ive-planned", apple: "https://music.apple.com/us/song/what-ive-planned/682758788" } },
        { name: "Fears to a Book", duration: "4:46", links: { spotify: "https://open.spotify.com/track/4ZOrBIjViL8gBgHzgBjflk?si=0723201d977f4583", soundcloud: "https://soundcloud.com/drewbeckmusic/fears-to-a-book", apple: "https://music.apple.com/us/song/fears-to-a-book/682758789" } },
        { name: "Josephine", duration: "2:09", links: { spotify: "https://open.spotify.com/track/3lSeT8EuIGaOb8ziLVcOmR?si=4c4e2e42368f4c07", soundcloud: "https://soundcloud.com/drewbeckmusic/josephine", apple: "https://music.apple.com/us/song/josephine/682758790" } },
        { name: "Paper Cup", duration: "5:03", links: { spotify: "https://open.spotify.com/track/32TqTMB3YTWlog9viz74US?si=8a7cca967c8649cd", soundcloud: "https://soundcloud.com/drewbeckmusic/paper-cup", apple: "https://music.apple.com/us/song/paper-cup/682758792" } },
        { name: "Into the Ground", duration: "2:44", links: { spotify: "https://open.spotify.com/track/4qIG3ZvWd79MNUduZ6etGn?si=25e133191cc748dd", soundcloud: "https://soundcloud.com/drewbeckmusic/into-the-ground", apple: "https://music.apple.com/us/song/into-the-ground/682758793" } },
        { name: "I Know You Don't", duration: "3:37", links: { spotify: "https://open.spotify.com/track/0zUw9lNBu7LjdUAhNabuLW?si=91fe2ab9bdd04058", soundcloud: "https://soundcloud.com/drewbeckmusic/i-know-you-dont", apple: "https://music.apple.com/us/song/i-know-you-dont/682758798" } },
        { name: "I Am a Criminal", duration: "1:14", links: { spotify: "https://open.spotify.com/track/18Aj7Ca3aexNH34pXf7wC5?si=7e7929ea4bdb43a6", soundcloud: "https://soundcloud.com/drewbeckmusic/i-am-a-criminal", apple: "https://music.apple.com/us/song/i-am-a-criminal/682758882" } },
        { name: "Time Always Takes Its Time on Me", duration: "3:59", links: { spotify: "https://open.spotify.com/track/3vwjkiVJR7n4lZc25YV1Qv?si=e8f9146fba294206", soundcloud: "https://soundcloud.com/drewbeckmusic/time-always-takes-its-time-on-me", apple: "https://music.apple.com/us/song/time-always-takes-its-time-on-me/682758883" } },
        { name: "Birds, Trees, And the Ceiling", duration: "2:44", links: { spotify: "https://open.spotify.com/track/5BzEIVSoLQ80YpyOJi7OVa?si=448def66b0a149f1", soundcloud: "https://soundcloud.com/drewbeckmusic/birds-trees-and-the-ceiling", apple: "https://music.apple.com/us/song/birds-trees-and-the-ceiling/682758886" } },
        { name: "My Compound Eyes", duration: "3:15", links: { spotify: "https://open.spotify.com/track/6WMtrKRod81ZKlUBEGwUsC?si=a40b24549728423c", soundcloud: "https://soundcloud.com/drewbeckmusic/my-compound-eyes", apple: "https://music.apple.com/us/song/my-compound-eyes/682758951" } },
        { name: "I'm Not Done (Thinking I Have Won)", duration: "3:25", links: { spotify: "https://open.spotify.com/track/17NkmpzAhAyMWDXnpDtWLr?si=c6a3f71941a24d5c", soundcloud: "https://soundcloud.com/drewbeckmusic/im-not-done-thinking-i-have-won", apple: "https://music.apple.com/us/song/im-not-done-thinking-i-have-won/682758952" } }
      ]
    }
  ];

  return (
    <div id="page-home" className="page active">
      {/* Unified Persistent Top-Left Badge */}
      <div
        ref={leftBadgeRef}
        className={`unified-badge ${isNavSticky ? 'floating-pill' : ''}`}
        style={{
          position: "fixed",
          top: isNavSticky ? "1.5rem" : "3vw",
          left: "3vw",
          zIndex: 1001,
          transition: "all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
          display: "flex",
          alignItems: "flex-start"
        }}
      >
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="tiny-badge" style={{ opacity: isNavSticky ? 1 : 0.4, transition: "opacity 0.5s ease" }}>
            <div className="box" style={{ opacity: isNavSticky ? 1 : 0.5, transition: "opacity 0.5s ease" }}></div>
            <div className="tracked-wide" style={{ fontSize: isNavSticky ? "0.45rem" : "0.65rem", lineHeight: 1.2, transition: "font-size 0.5s ease" }}>
              Drew <br />
              Beck <br />
              Music
            </div>
          </div>
        </Link>
      </div>



      {/* Biography Section */}
      <div className="canvas-bio" ref={bioRef}>

        {/* Morphing Right Navbar */}
        <nav
          className="nav-absolute"
          ref={rightNavRef}
          style={{
            position: isNavSticky ? "fixed" : "absolute",
            justifyContent: 'flex-end',
            top: 0,
            padding: isNavSticky ? "1.5rem 3vw" : "2.5rem 3vw",
            transition: "padding 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
            zIndex: 1000
          }}
        >
          <div
            ref={rightNavPillRef}
            style={{
              display: "flex",
              gap: "var(--space-md)",
              transition: "all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
              padding: isNavSticky ? "0.8rem 1.2rem" : "0",
              backgroundColor: isNavSticky ? "rgba(239, 236, 230, 0.85)" : "transparent",
              backdropFilter: isNavSticky ? "blur(8px)" : "none",
              boxShadow: isNavSticky ? "0 4px 15px rgba(0, 0, 0, 0.05)" : "none",
              border: isNavSticky ? "1px solid rgba(22, 22, 22, 0.05)" : "1px solid transparent",
              borderRadius: "4px",
              pointerEvents: "auto"
            }}
          >
            <Link to="/album" style={{ cursor: "pointer", textDecoration: "none", color: "var(--text-color)" }} className="tracked-wide hover-underline-animation hover-bold">MUSIC</Link>
            <Link to="/tour" style={{ cursor: "pointer", textDecoration: "none", color: "var(--text-color)" }} className="tracked-wide hover-underline-animation hover-bold">TOUR</Link>
          </div>
        </nav>

        <section
          className={`hero-section ${isHeroVisible ? 'is-visible' : ''}`}
          ref={heroRef}
        >
          {/* Combined Liquid Physics */}
          <motion.div className="drop drop-lg" style={{ y: dropsY[0], rotate: dropsRotate[0] }} />
          <motion.div className="drop" style={{ width: '40px', height: '40px', top: '20%', right: '10%', y: dropsY[1], rotate: dropsRotate[1] }} />
          <motion.div className="drop" style={{ width: '25px', height: '25px', bottom: '15%', left: '20%', y: dropsY[2], rotate: dropsRotate[2] }} />
          <motion.div className="drop" style={{ width: '60px', height: '60px', top: '60%', left: '5%', y: dropsY[3], rotate: dropsRotate[3] }} />

          <motion.div className="hero-content" style={{ opacity: heroOpacity, y: heroY }}>
            <div className="tracked-extreme hover-underline-animation" style={{ marginBottom: "1rem" }}>Coming in Hot</div>
            <div className="title-mono" style={{ fontSize: "3.5rem" }}>{typedText}<span className="typing-cursor">|</span></div>
            <div className="hairline-divider" style={{ width: "100px", height: "1px", background: "var(--text-color)", margin: "2rem 0" }}></div>
            <div className="tracked-wide" style={{ opacity: 0.6 }}>MULTI-INSTRUMENTALIST / SINGER-SONGWRITER</div>
          </motion.div>

          {/* Combined Backdrop Physics */}
          {/* Layer 1: Blob — fades out as rectangle fades in */}
          <motion.div
            className="hero-portrait"
            style={{
              position: 'fixed',
              top: 0,
              zIndex: 0,
              width: '55%',
              right: 0,
              transformOrigin: 'center center',
              scale: portraitScale,
              filter: portraitFilter,
              opacity: blobLayerOpacity,
              clipPath: 'url(#blob-hero)',
            }}
          />
          {/* Layer 2: Rectangle with shrinking corners — fades in */}
          <motion.div
            className="hero-portrait"
            style={{
              position: 'fixed',
              top: 0,
              zIndex: 0,
              width: '55%',
              right: 0,
              transformOrigin: 'center center',
              scale: portraitScale,
              filter: portraitFilter,
              opacity: rectLayerOpacity,
              borderRadius: rectBorderRadius,
              overflow: 'hidden',
            }}
          />
        </section>

        <div className="editorial-container" style={{ position: 'relative', zIndex: 5, background: 'rgba(239, 236, 230, 0.75)', backdropFilter: 'blur(8px)', marginTop: '20vh' }}>
          <div className="editorial-text">
            <p className="lead">Drew Beck's music is a reflection of his soulful and introspective nature. His music is a blend of folk, rock, and indie, with lyrics that are both poignant and relatable.</p>
            <div className="editorial-grid">
              <p>Drew’s songs are reminiscent of Elliott Smith, Arcade Fire, and The Cure. He has been a familiar face on stages around the globe and has appeared on late night TV shows such as The Late Show With Stephen Colbert and Jimmy Kimmel Live!.</p>
              <p>Recognized as a leader in the LA indie scene, not only has Drew made a name for himself as a hired guitar player/vocalist (Cold War Kids, Mondo Cozmo, The Moth & The Flame), his songwriting has also garnered very credible attention.</p>
              <p>Experiences also shaped his songwriting. As The Folklore Sessions wrote about Beck’s 2021 “Peace And Flowers” EP, “there's a much more interesting and honest tone that comes from Beck than some other artists that currently reside on the Hollywood hills.” Both critics and fans agreed with Oregon Public Broadcasting’s assessment of Drew’s future when they wrote, “2021 is shaping up to be a potential breakout year for the talented musician.</p>
              <p>Woven into the fabric of the Los Angeles indie rock scene for more than 10 years, Drew grew up in the small mountain town of Lake Arrowhead, CA breaking out in 2013 with his debut album, “The Only Way Out Is Through.”</p>
            </div>
          </div>

          <div className="quote-grid">
            <div className="quote-item">
              <div className="quote-text">"A masterclass in restraint and textural brilliance. Beck finds the notes between the notes."</div>
              <div className="tracked-wide" style={{ fontSize: "0.55rem" }}>— THE WIRE</div>
            </div>
            <div className="quote-item">
              <div className="quote-text">"Breathtakingly intimate. It feels as though he's playing directly for your heartbeat."</div>
              <div className="tracked-wide" style={{ fontSize: "0.55rem" }}>— PITCHFORK</div>
            </div>
          </div>

          <div className="timeline">
            <div className="timeline-header">
              <div className="tracked-extreme">DISCOGRAPHY TIMELINE</div>
              <div className="tracked-wide" style={{ opacity: 0.4 }}>2013 — 2022</div>
            </div>

            {discography.map((item, index) => (
              <TimelineItem key={index} {...item} />
            ))}
          </div>

          <footer style={{ marginTop: "var(--space-xl)", paddingBottom: "var(--space-md)", borderTop: "1px solid rgba(22,22,22,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="tracked-wide" style={{ fontSize: "0.5rem" }}>© 2026 DREW BECK MUSIC</div>
            <a
              href="https://drewbeckmusic.bandcamp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="tracked-wide bandcamp-btn"
            >
              Bandcamp | Drew Beck
            </a>
          </footer>
        </div>

        <div className="drop drop-sm"></div>
      </div>
    </div>
  );
}
