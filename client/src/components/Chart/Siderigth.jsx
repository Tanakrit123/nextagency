import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
} from "recharts";

function Siderigth() {
  // ข้อมูลสำหรับกราฟแต่ละตัว
  const dataLineChart = [
    { name: "Page A", uv: 4000, pv: 2400, amt: 2400 },
    { name: "Page B", uv: 3000, pv: 1398, amt: 2210 },
    { name: "Page C", uv: 2000, pv: 9800, amt: 2290 },
    { name: "Page D", uv: 2780, pv: 3908, amt: 2000 },
    { name: "Page E", uv: 1890, pv: 4800, amt: 2181 },
    { name: "Page F", uv: 2390, pv: 3800, amt: 2500 },
    { name: "Page G", uv: 3490, pv: 4300, amt: 2100 },
  ];

  const dataBarChart = [
    { name: "Page A", uv: 4000, pv: 2400, amt: 2400 },
    { name: "Page B", uv: 3000, pv: 1398, amt: 2210 },
    { name: "Page C", uv: 2000, pv: 9800, amt: 2290 },
    { name: "Page D", uv: 2780, pv: 3908, amt: 2000 },
    { name: "Page E", uv: 1890, pv: 4800, amt: 2181 },
    { name: "Page F", uv: 2390, pv: 3800, amt: 2500 },
    { name: "Page G", uv: 3490, pv: 4300, amt: 2100 },
  ];

  const dataPieChart = [
    { name: "Group A", value: 400 },
    { name: "Group B", value: 300 },
    { name: "Group C", value: 300 },
    { name: "Group D", value: 200 },
  ];

  return (
    <>
      <div
        className="card"
        style={{ width: "16rem", height: "20rem", backgroundColor: "#131212" }}
      >
        <div className="card-body">
          <h5 className="card-title">Line Chart</h5>
          <LineChart width={230} height={250} data={dataLineChart}>
            <XAxis dataKey="name" />
            <YAxis />
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
            <Tooltip />
            <Legend />
          </LineChart>
        </div>
      </div>
      <div
        className="card mt-3"
        style={{ width: "16rem", height: "20rem", backgroundColor: "#131212" }}
      >
        <div className="card-body">
          <h5 className="card-title">Bar Chart</h5>
          <BarChart width={230} height={250} data={dataBarChart}>
            <XAxis dataKey="name" />
            <YAxis />
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <Bar dataKey="pv" fill="#8884d8" />
            <Bar dataKey="uv" fill="#82ca9d" />
            <Tooltip />
            <Legend />
          </BarChart>
        </div>
      </div>
      <div
        className="card mt-3"
        style={{ width: "16rem", height: "20rem", backgroundColor: "#131212" }}
      >
        <div className="card-body">
          <h5 className="card-title">Pie Chart</h5>
          <PieChart width={230} height={250}>
            <Pie
              dataKey="value"
              isAnimationActive={false}
              data={dataPieChart}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              label
            />
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </>
  );
}

export default Siderigth;
