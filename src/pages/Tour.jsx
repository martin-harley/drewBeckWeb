import { Link } from "react-router-dom";

export default function Tour() {
  return (
    <div id="page-tour" className="page active">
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

      <div className="drop drop-1"></div>
      <div className="drop drop-2"></div>

      <div className="canvas-tour">
        <div className="tour-header-nav">
          <div className="meta-top-left">
            <div className="tracked-extreme" style={{ marginTop: "6rem", color: "var(--text-color)", opacity: 0.5 }}>WORLD TOUR</div>
          </div>
        </div>

        <div className="editorial-bg">
          <img
            src="https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&amp;w=2070&amp;auto=format&amp;fit=crop"
            className="editorial-image-tour"
            alt="Concert atmosphere"
          />
        </div>

        <div className="tour-container">
          <div className="tour-header-titles">
            <div>
              <div className="tracked-extreme" style={{ fontSize: "0.6rem", marginBottom: "0.5rem" }}>SCHEDULED DATES</div>
              <h1 style={{ fontFamily: "var(--font-mono)", fontSize: "3.5vw", fontWeight: 400 }}>World Tour 2024</h1>
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "4rem", opacity: 0.1 }}>巡</div>
          </div>

          <div className="tour-table">
            <div className="tour-row">
              <div className="date">10.12</div>
              <div className="location">New York, NY</div>
              <div className="venue">The Bowery Ballroom</div>
              <div className="status"><span className="status-pill soldout">Sold Out</span></div>
            </div>
            <div className="tour-row">
              <div className="date">10.15</div>
              <div className="location">Chicago, IL</div>
              <div className="venue">Thalia Hall</div>
              <div className="status"><span className="status-pill available">Tickets</span></div>
            </div>
            <div className="tour-row">
              <div className="date">10.18</div>
              <div className="location">London, UK</div>
              <div className="venue">Union Chapel</div>
              <div className="status"><span className="status-pill soldout">Sold Out</span></div>
            </div>
            <div className="tour-row">
              <div className="date">10.21</div>
              <div className="location">Paris, FR</div>
              <div className="venue">Le Trianon</div>
              <div className="status"><span className="status-pill available">Tickets</span></div>
            </div>
            <div className="tour-row">
              <div className="date">10.24</div>
              <div className="location">Berlin, DE</div>
              <div className="venue">Passionskirche</div>
              <div className="status"><span className="status-pill low">Low Stock</span></div>
            </div>
            <div className="tour-row">
              <div className="date">10.28</div>
              <div className="location">Amsterdam, NL</div>
              <div className="venue">Paradiso</div>
              <div className="status"><span className="status-pill available">Tickets</span></div>
            </div>
            <div className="tour-row">
              <div className="date">11.02</div>
              <div className="location">Seoul, KR</div>
              <div className="venue">Hyundai Card Understage</div>
              <div className="status"><span className="status-pill low">Low Stock</span></div>
            </div>
            <div className="tour-row">
              <div className="date">11.05</div>
              <div className="location">Tokyo, JP</div>
              <div className="venue">Blue Note Tokyo</div>
              <div className="status"><span className="status-pill soldout">Sold Out</span></div>
            </div>
          </div>
        </div>

        <div className="tour-footer">
          <div className="tracked-wide" style={{ opacity: 0.4 }}>© 2024 DREW BECK MUSIC</div>
          <div style={{ display: "flex", gap: "2rem" }}>
            <a href="#" className="tracked-wide" style={{ textDecoration: "none", color: "var(--text-color)" }}>Mailing List</a>
            <a href="#" className="tracked-wide" style={{ textDecoration: "none", color: "var(--text-color)" }}>Instagram</a>
            <a href="#" className="tracked-wide" style={{ textDecoration: "none", color: "var(--text-color)" }}>Spotify</a>
          </div>
        </div>
      </div>
    </div>
  );
}
