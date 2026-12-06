import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Typography
} from "@mui/material";

function ActiveAlarms({ alarms }) {
    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Active Alarms
            </Typography>

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Alarm ID</TableCell>
                            <TableCell>Device ID</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Created Time</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {alarms.map((alarm) => (
                            <TableRow key={alarm.id}>
                                <TableCell>{alarm.id}</TableCell>
                                <TableCell>{alarm.deviceId}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={alarm.status}
                                        color="error"
                                    />
                                </TableCell>
                                <TableCell>
                                    {new Date(
                                        alarm.createdTime
                                    ).toLocaleString()}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}

export default ActiveAlarms;
