import {useContext} from "react";
import {AppointmentContext} from "../contexts/AppointmentContext.js";

export const AppointmentItem = ({ id, date, time, people }) => {
    const { deleteAppointment } = useContext(AppointmentContext);
    return (
        <li className="list-group-item">
            <div className="d-flex justify-content-between">
                <div className="row flex-grow-1">
                    <div className="col">
                        <p><strong>Fecha:</strong> {date}</p>
                    </div>
                    <div className="col">
                        <p><strong>Hora:</strong> {time}</p>
                    </div>
                    <div className="col">
                        <p><strong>Personas:</strong> {people}</p>
                    </div>
                </div>
                <div>
                    <button className="btn text-danger" onClick={() => deleteAppointment(id)} >&times;</button>
                </div>
            </div>

        </li>
    )
}