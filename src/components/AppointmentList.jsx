import {AppointmentItem} from "./AppointmentItem.jsx";
import {useContext} from "react";
import {AppointmentContext} from "../contexts/AppointmentContext.js";

export const AppointmentList = () => {
    const { appointments } = useContext(AppointmentContext);

    return (
        <ul className="list-group">
            {appointments.length > 0 ? (
                appointments.map((appointment) => (
                    <AppointmentItem key={appointment.id} {...appointment} />
                ))
            ) : (
                <li className="list-group-item text-center">
                    <h5>Sin reservas</h5>
                </li>
            )}
        </ul>
    )
}