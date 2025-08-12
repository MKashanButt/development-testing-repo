function SheetData() {
  return (
    <section className="sheet-data">
      <h2>Sheets Overview</h2>
      <div className="data-counters">
        <div className="counter">
          <h3>
            DME Data
            <span>10</span>
          </h3>
          <div className="progress-bar">
            <progress value={100} max={100} className="main-progress" />
            <progress value={0} max={0} className="secondary-progress" />
          </div>
        </div>
        <div className="counter">
          <h3>
            DME Data
            <span>20</span>
          </h3>
          <div className="progress-bar">
            <progress value={20} max={100} className="main-progress" />
            <progress
              value={100 - 20}
              max={100}
              className="secondary-progress"
            />
          </div>
        </div>
        <div className="counter">
          <h3>
            DME Data
            <span>80</span>
          </h3>
          <div className="progress-bar">
            <progress value={80} max={100} className="main-progress" />
            <progress
              value={100 - 80}
              max={100}
              className="secondary-progress"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SheetData;
