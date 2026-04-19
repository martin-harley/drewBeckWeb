import { Link } from "react-router-dom";

export default function Album() {
  return (
    <div id="page-album" className="page active">
      {/* Global Floating Nav */}
      <div className="unified-badge floating-pill" style={{ position: "fixed", top: "1.5rem", left: "3vw", zIndex: 1001 }}>
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <div className="tiny-badge">
            <div className="box"></div>
            <div className="tracked-wide" style={{ fontSize: "0.45rem", lineHeight: 1.2 }}>
              DREW<br />BECK<br />MUSIC
            </div>
          </div>
        </Link>
      </div>

      <nav className="nav-absolute" style={{ position: "fixed", justifyContent: 'flex-end', top: 0, padding: "1.5rem 3vw", zIndex: 1000 }}>
        <div className="floating-pill" style={{ display: "flex", gap: "var(--space-md)", alignItems: "center" }}>
          <Link to="/album" style={{ cursor: "pointer", textDecoration: "none", color: "var(--text-color)" }} className="tracked-wide">MUSIC</Link>
          <Link to="/tour" style={{ cursor: "pointer", textDecoration: "none", color: "var(--text-color)" }} className="tracked-wide">TOUR</Link>
        </div>
      </nav>

      <div className="canvas-album">

        <div className="drop drop-a"></div>
        <div className="drop drop-b"></div>

        <div className="meta-top-left-abs">
          <div className="tracked-extreme" style={{ marginTop: "6rem", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>RELEASE 01</div>
        </div>

        <div className="vinyl-record"></div>

        <div className="album-mask-container">
          <img
            src="https://images.unsplash.com/photo-1445985543470-41fba5c3144a?q=80&amp;w=2070&amp;auto=format&amp;fit=crop"
            alt="Acoustic Session Vol 1"
            className="album-image"
          />
        </div>

        <div className="main-layout">
          <div className="tracklist-section">
            <div className="title-group" style={{ marginBottom: "4rem" }}>
              <div className="tracked-wide" style={{ letterSpacing: "0.8em", marginBottom: "1rem" }}>DREW BECK</div>
              <div className="title-mono-album">FALSE EVIDENCE APPEARING REAL</div>
            </div>

            <div className="track-item">
              <span className="track-num">01</span>
              <span className="track-title">What I've Planned</span>
              <span className="track-duration">02:34</span>
            </div>
            <div className="track-item">
              <span className="track-num">02</span>
              <span className="track-title">Fears to a Book</span>
              <span className="track-duration">04:46</span>
            </div>
            <div className="track-item">
              <span className="track-num">03</span>
              <span className="track-title">Josephine</span>
              <span className="track-duration">02:09</span>
            </div>
            <div className="track-item">
              <span className="track-num">04</span>
              <span className="track-title">Paper Cup</span>
              <span className="track-duration">05:03</span>
            </div>
            <div className="track-item">
              <span className="track-num">05</span>
              <span className="track-title">Into the Ground</span>
              <span className="track-duration">02:44</span>
            </div>
            <div className="track-item" style={{ borderBottom: "2px solid var(--text-color)" }}>
              <span className="track-num">06</span>
              <span className="track-title">I Know You Don't</span>
              <span className="track-duration">03:37</span>
            </div>
            <div className="track-item">
              <span className="track-num">07</span>
              <span className="track-title">I Am a Criminal</span>
              <span className="track-duration">01:14</span>
            </div>
            <div className="track-item">
              <span className="track-num">08</span>
              <span className="track-title">Time Always Takes Its Time on Me</span>
              <span className="track-duration">03:59</span>
            </div>
            <div className="track-item">
              <span className="track-num">09</span>
              <span className="track-title">Birds, Trees, And the Ceiling</span>
              <span className="track-duration">02:44</span>
            </div>
            <div className="track-item">
              <span className="track-num">10</span>
              <span className="track-title">My Compound Eyes</span>
              <span className="track-duration">03:15</span>
            </div>
            <div className="track-item">
              <span className="track-num">11</span>
              <span className="track-title">I'm Not Done (Thinking I Have Won)</span>
              <span className="track-duration">03:25</span>
            </div>

            <div className="release-notes">
              Recorded live in a converted barn in upstate New York.
              One microphone, one guitar, and the sound of the surrounding woods.
              An exploration of silence as much as sound.
            </div>
          </div>

          <div className="meta-section" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingBottom: "15vh" }}>
            <div className="release-meta">
              <div>
                <p className="tracked-wide" style={{ fontSize: "0.5rem", opacity: 0.5 }}>DATE</p>
                <p>SEPT 24 2024</p>
              </div>
              <div>
                <p className="tracked-wide" style={{ fontSize: "0.5rem", opacity: 0.5 }}>LABEL</p>
                <p>DRIFT RECORDS</p>
              </div>
              <div>
                <p className="tracked-wide" style={{ fontSize: "0.5rem", opacity: 0.5 }}>FORMAT</p>
                <p>12" VINYL / DIGI</p>
              </div>
            </div>
          </div>
        </div>

        <div className="player-bar">
          <div className="play-trigger">
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
          </div>
          <div style={{ minWidth: "150px" }}>
            <p className="tracked-wide" style={{ fontSize: "0.55rem", marginBottom: "2px" }}>NOW PLAYING</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>04. Fading Embers</p>
          </div>
          <div className="waveform-container">
            <div className="wave-bar active" style={{ height: "10px" }}></div>
            <div className="wave-bar active" style={{ height: "25px" }}></div>
            <div className="wave-bar active" style={{ height: "35px" }}></div>
            <div className="wave-bar active" style={{ height: "20px" }}></div>
            <div className="wave-bar active" style={{ height: "40px" }}></div>
            <div className="wave-bar" style={{ height: "15px" }}></div>
            <div className="wave-bar" style={{ height: "30px" }}></div>
            <div className="wave-bar" style={{ height: "25px" }}></div>
            <div className="wave-bar" style={{ height: "35px" }}></div>
            <div className="wave-bar" style={{ height: "20px" }}></div>
            <div className="wave-bar" style={{ height: "10px" }}></div>
            <div className="wave-bar" style={{ height: "25px" }}></div>
            <div className="wave-bar" style={{ height: "30px" }}></div>
            <div className="wave-bar" style={{ height: "20px" }}></div>
            <div className="wave-bar" style={{ height: "35px" }}></div>
            <div className="wave-bar" style={{ height: "40px" }}></div>
            <div className="wave-bar" style={{ height: "15px" }}></div>
            <div className="wave-bar" style={{ height: "10px" }}></div>
            <div className="wave-bar" style={{ height: "25px" }}></div>
            <div className="wave-bar" style={{ height: "20px" }}></div>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>01:42 / 06:01</div>
        </div>

      </div>
    </div>
  );
}
