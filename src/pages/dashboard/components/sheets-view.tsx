function SheetView() {
  return (
    <section className="sheet-view">
      <div>
        <h2>My Sheets</h2>
        <span>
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
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
        </span>
      </div>
      <button className="company-pill">Squad Medical Supplies</button>
      <form method="POST" className="sheet-search-form">
        <input
          type="search"
          name="sheet-search"
          id="sheet-search-input"
          placeholder="Search Sheet"
        />
        <button>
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
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
        </button>
      </form>
      <section className="sheet-list">
        <div>
          <div>
            <img src="https://placehold.co/50x50" alt="placholder image" />
            <span className="count-pill">4</span>
          </div>
          <h3>DME Data</h3>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque,
            sint.
          </p>
        </div>
        <div>
          <div>
            <img src="https://placehold.co/50x50" alt="placholder image" />
            <span className="count-pill">8</span>
          </div>
          <h3>DME Data</h3>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque,
            sint.
          </p>
        </div>
        <div>
          <div>
            <img src="https://placehold.co/50x50" alt="placholder image" />
            <span className="count-pill">2</span>
          </div>
          <h3>DME Data</h3>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque,
            sint.
          </p>
        </div>
      </section>
    </section>
  );
}

export default SheetView;
