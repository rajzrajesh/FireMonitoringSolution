// src/pages/Dashboard.jsx

import DashboardCards from "../components/DashboardCards";
import ActiveAlarms from "../components/alarms/ActiveAlarms";
import Notifications from "../pages/Notifications";

function Dashboard() {
    const alarms = [
        {
            id: 1,
            deviceId: 101,
            status: "ACTIVE",
            createdTime: new Date()
        },
        {
            id: 1,
            deviceId: 101,
            status: "ACTIVE",
            createdTime: new Date()
        },
        {
            id: 1,
            deviceId: 101,
            status: "ACTIVE",
            createdTime: new Date()
        },
        {
            id: 1,
            deviceId: 101,
            status: "ACTIVE",
            createdTime: new Date()
        }
    ];
    return (
        <div style={{ padding: "20px" }}>

            <DashboardCards deviceCount={10} activeAlarmCount={1} notificationCount={1}/>

            <ActiveAlarms alarms={alarms} style={{ margin: "20px" }} />

            <Notifications style={{ margin: "20px" }} />
        </div>
    );
}

export default Dashboard;