import { useTranslation } from "react-i18next";
import { Table, Badge } from "reactstrap";

const WorkHoursTable = ({ profile }) => {

    const { t } = useTranslation(['global', 'myStoreProfile']);

    const daysOfWeek = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ];

    const maxShifts = Math.max(
        ...Object.values(profile?.working_hours || {}).map(
            (periods) => periods.length
        )
    );

    const tableData = daysOfWeek.map((day) => {
        const shifts = profile?.working_hours?.[day] || [];
        return {
            day,
            shifts,
            isClosed: shifts.length === 0,
        };
    });

    return (
        <div style={{ overflowX: "auto" }}>
            <Table
                bordered
                
                className="text-center"
                style={{ minWidth: "700px" }}
            >
                <thead>
                    <tr>
                        <th>{t("Day")}</th>
                        {Array.from({ length: maxShifts }).map((_, i) => (
                            <th key={i}>{t("Shift")} {i + 1}</th>
                        ))}
                        <th>{t("Status")}</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row, index) => (
                        <tr key={index}>
                            <td className="fw-bold">{t(row.day)}</td>
                            {Array.from({ length: maxShifts }).map((_, i) => (
                                <td key={i} className="text-center">
                                    {row.shifts[i] ? (
                                        <span>
                                            {row.shifts[i].from} - {row.shifts[i].to}
                                        </span>
                                    ) : (
                                        <span>—</span>
                                    )}
                                </td>
                            ))}
                            <td className="text-center">
                                <Badge
                                    pill
                                    color={row.isClosed ? "light-danger" : "light-success"}
                                >
                                    {row.isClosed ? t("Closed") : t("Open")}
                                </Badge>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default WorkHoursTable;
