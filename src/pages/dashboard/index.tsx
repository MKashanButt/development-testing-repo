import Template from "../../components/template";
import SheetView from "./components/sheets-view";
import SheetChart from "./components/sheet-chart";
import NotificationList from "./components/notification-list";
import { addStyleSheetLink } from "../../utils/helpers";

function Dashboard() {
  addStyleSheetLink("dashboard.css");
  return (
    <Template pageHeading="Management Dashboard">
      <div className="dashboard-container">
        <SheetView />
        <SheetChart />
        <NotificationList />
      </div>
    </Template>
  );
}

export default Dashboard;
