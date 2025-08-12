function MessageList() {
  return (
    <section className="messages">
      <h2>
        Messages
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
            <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
            <path d="m21 3-9 9" />
            <path d="M15 3h6v6" />
          </svg>
        </span>
      </h2>
      <div className="message-list">
        <div className="message">
          <img
            src="https://placehold.co/40x40/white/black"
            alt="placholder image"
          />
          <div className="content">
            <p>XYZ User</p>
            <p>Lorem ipsum dolor sit am...</p>
          </div>
          <p>10:42 AM</p>
        </div>
        <div className="message">
          <img
            src="https://placehold.co/40x40/white/black"
            alt="placholder image"
          />
          <div className="content">
            <p>XYZ User</p>
            <p>Lorem ipsum dolor sit am...</p>
          </div>
          <p>10:42 AM</p>
        </div>
        <div className="message">
          <img
            src="https://placehold.co/40x40/white/black"
            alt="placholder image"
          />
          <div className="content">
            <p>XYZ User</p>
            <p>Lorem ipsum dolor sit am...</p>
          </div>
          <p>10:42 AM</p>
        </div>
        <div className="message">
          <img
            src="https://placehold.co/40x40/white/black"
            alt="placholder image"
          />
          <div className="content">
            <p>XYZ User</p>
            <p>Lorem ipsum dolor sit am...</p>
          </div>
          <p>10:42 AM</p>
        </div>
      </div>
    </section>
  );
}

export default MessageList;
