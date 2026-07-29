// components/dashboard/Dashboard.js
// Lays out the dashboard shell (top bar, sidebar watchlist, tab menu +
// routed content) the same way the original clone's Dashboard.js does.

import React from "react";
import { Routes, Route } from "react-router-dom";

import TopBar from "./TopBar";
import Menu from "./Menu";
import WatchList from "./WatchList";
import Summary from "./Summary";
import LiveChart from "./LiveChart";
import Holdings from "./Holdings";
import Positions from "./Positions";
import Orders from "./Orders";
import Funds from "./Funds";
import { GeneralContextProvider } from "../../context/GeneralContext";

const Dashboard = () => {
  return (
    <GeneralContextProvider>
      <TopBar />
      <div className="nv-dashboard">
        <div className="nv-sidebar">
          <WatchList />
        </div>
        <div className="flex-grow-1">
          <Menu />
          <div className="nv-content">
            <Routes>
              <Route index element={<Summary />} />
              <Route path="live" element={<LiveChart />} />
              <Route path="orders" element={<Orders />} />
              <Route path="holdings" element={<Holdings />} />
              <Route path="positions" element={<Positions />} />
              <Route path="funds" element={<Funds />} />
            </Routes>
          </div>
        </div>
      </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;
