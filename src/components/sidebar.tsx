function Sidebar() {
  return (
    <aside>
      <nav>
        <a href="/">
          <span className="icon-pill">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <rect width="7" height="9" x="3" y="3" rx="1" />
              <rect width="7" height="5" x="14" y="3" rx="1" />
              <rect width="7" height="9" x="14" y="12" rx="1" />
              <rect width="7" height="5" x="3" y="16" rx="1" />
            </svg>
          </span>
        </a>
        <a href="/sheets">
          <span className="icon-pill">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5V19A9 3 0 0 0 15 21.84" />
              <path d="M21 5V8" />
              <path d="M21 12L18 17H22L19 22" />
              <path d="M3 12A9 3 0 0 0 14.59 14.87" />
            </svg>
          </span>
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;
