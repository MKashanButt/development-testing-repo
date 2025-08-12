import Template from "../../components/template";
import { addStyleSheetLink } from "../../utils/helpers";
import DataTable from "./components/data-table";
import SheetView from "./components/sheets-view";

function Sheets() {
  addStyleSheetLink("sheets.css");
  return (
    <Template pageHeading="Sheets Management">
      <div className="sheets-container">
        <SheetView />
        <DataTable />
      </div>
    </Template>
  );
}

export default Sheets;
