import Cardcount from "./Cardcount";
import Linechart from "./Linechart";
import PieChartComponent from "./PieChart";
import Siderigth from "./Siderigth";
import Sidebar from "../Sidebar";
import "../../../css/background.css";
import User from "./User";

function AllChart() {
  return (
    <div className="gradient">
      <div className="container-fluid">
        <div className="row flex-nowrap">
          <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 ">
            <Sidebar />
          </div>
          <div className="col py-3">
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-10">
                  <div
                    style={{ backgroundColor: "#131212" }}
                    className="rounded pt-4"
                  >
                    <Cardcount />
                    <div className="container-fluid mt-4 pb-5">
                      <div className="row">
                        <div className="col-md-8 mt-3">
                          <Linechart />
                        </div>
                        <div className="col-md-4 mt-3">
                          <PieChartComponent />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="mt-4 rounded pt-2 pb-2"
                    style={{ backgroundColor: "#131212" }}
                  >
                    <User />
                  </div>
                </div>
                <div className="col-md-2">
                  <Siderigth />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllChart;
