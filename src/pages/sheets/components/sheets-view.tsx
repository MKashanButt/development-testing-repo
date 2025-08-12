import DeleteButton from "../../../components/delete-button";
import EditButton from "../../../components/edit-button";

function SheetView() {
  return (
    <section className="sheet-view">
      <h2>Sheets</h2>
      <div className="sheet-list">
        <div className="sheet-info">
          <div className="content">
            <h3>DME Data</h3>
            <div>
              <button className="view-sheet">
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
                  <path d="M11 9a1 1 0 0 0 1-1V5.061a1 1 0 0 1 1.811-.75l6.836 6.836a1.207 1.207 0 0 1 0 1.707l-6.836 6.835a1 1 0 0 1-1.811-.75V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="info">
            <p>Created By</p>
            <img src="https://placehold.co/40/white/black" alt="" />
          </div>
        </div>
        <div className="sheet-info">
          <div className="content">
            <h3>DME Data</h3>
            <div>
              <EditButton />
              <DeleteButton />
            </div>
          </div>
          <div className="info">
            <p>Created By</p>
            <img src="https://placehold.co/40/white/black" alt="" />
          </div>
        </div>
        <div className="sheet-info">
          <div className="content">
            <h3>DME Data</h3>
            <div>
              <EditButton />
              <DeleteButton />
            </div>
          </div>
          <div className="info">
            <p>Created By</p>
            <img src="https://placehold.co/40/white/black" alt="" />
          </div>
        </div>
        <div className="sheet-info">
          <div className="content">
            <h3>DME Data</h3>
            <div>
              <EditButton />
              <DeleteButton />
            </div>
          </div>
          <div className="info">
            <p>Created By</p>
            <img src="https://placehold.co/40/white/black" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SheetView;
