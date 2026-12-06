// src/components/DashboardCards.jsx

import {
    Grid,
    Card,
    CardContent,
    Typography
} from "@mui/material";

import SensorsIcon from "@mui/icons-material/Sensors";
import WarningIcon from "@mui/icons-material/Warning";
import NotificationsIcon from "@mui/icons-material/Notifications";

function DashboardCards({
    deviceCount,
    activeAlarmCount,
    notificationCount
}) {
    return (
        <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
                <Card>
                    <CardContent>
                        <SensorsIcon />
                        <Typography variant="h6">
                            Devices
                        </Typography>
                        <Typography variant="h4">
                            {deviceCount}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} md={4}>
                <Card>
                    <CardContent>
                        <WarningIcon />
                        <Typography variant="h6">
                            Active Alarms
                        </Typography>
                        <Typography variant="h4">
                            {activeAlarmCount}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} md={4}>
                <Card>
                    <CardContent>
                        <NotificationsIcon />
                        <Typography variant="h6">
                            Notifications
                        </Typography>
                        <Typography variant="h4">
                            {notificationCount}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default DashboardCards;