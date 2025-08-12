import { LineChart } from "@mui/x-charts";
import { PieChart } from "@mui/x-charts/PieChart";
import SheetData from "./sheet-data-count";

function SheetChart() {
  const margin = { right: 24 };
  const uData = [200, 100, 50, 200, 100, 300];
  const pData = [100, 50, 200, 150, 100, 50];
  const xLabels = [
    "Month A",
    "Month B",
    "Month C",
    "Month D",
    "Month E",
    "Month F",
  ];

  return (
    <section className="sheet-chart">
      <section className="sheet-overview">
        <h2>
          Sheets Overview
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
        <div>
          <PieChart
            height={220}
            series={[
              {
                data: [
                  {
                    value: 10,
                    color: "orange",
                  },
                  {
                    value: 20,
                    color: "black",
                  },
                  {
                    value: 50,
                    color: "green",
                  },
                  {
                    value: 50,
                    color: "purple",
                  },
                  {
                    value: 50,
                    color: "red",
                  },
                ],
                innerRadius: 90,
                outerRadius: 40,
                paddingAngle: 5,
                cornerRadius: 5,
                startAngle: 0,
                endAngle: 360,
                cx: "50%",
                cy: "50%",
              },
            ]}
          />
        </div>
      </section>
      <section className="sheet-overview">
        <h2>
          Data Overview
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
        <div>
          <LineChart
            height={200}
            series={[
              { data: pData, label: "pv" },
              { data: uData, label: "uv" },
            ]}
            xAxis={[{ scaleType: "point", data: xLabels }]}
            yAxis={[{ width: 50 }]}
            margin={margin}
          />
        </div>
      </section>
      <SheetData />
    </section>
  );
}

export default SheetChart;
