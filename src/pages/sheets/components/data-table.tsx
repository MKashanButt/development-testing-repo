function DataTable() {
  return (
    <section className="data-table">
      <h2>DME Data</h2>
      <section className="table">
        <div className="table-header">
          <div className="table-cel">
            <p>Name</p>
          </div>
          <div className="table-cel">
            <p>Name</p>
          </div>
          <div className="table-cel">
            <p>Name</p>
          </div>
          <div className="table-cel">
            <p>Name</p>
          </div>
        </div>
        <div className="table-body">
          {Array.from({ length: 10 }).map((_, i) => (
            <div className="table-row" key={i}>
              <div className="table-cel">
                <p>Name</p>
              </div>
              <div className="table-cel">
                <p>Name</p>
              </div>
              <div className="table-cel">
                <p>Name</p>
              </div>
              <div className="table-cel">
                <p>Name</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

export default DataTable;
