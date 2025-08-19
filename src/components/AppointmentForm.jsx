import {useContext, useState} from "react";
import {AppointmentContext} from "../contexts/AppointmentContext.js";
import { v4 as uuidv4 } from "uuid";

const AppointmentForm = () => {
    const { initialAppointment, addAppointment } = useContext(AppointmentContext);

    const [formData, setFormData] = useState({...initialAppointment, id: uuidv4()});

    const inputChangeHandler = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    const formSubmitHandler = (e) => {
        e.preventDefault();
        addAppointment(formData);
        setFormData({...initialAppointment, id: uuidv4()})
    }

  return(
      <>
          <h2>Reserva tu mesa</h2>
          <form onSubmit={formSubmitHandler}>
              <div className="mb-3">
                  <label htmlFor="date">Fecha</label>
                  <input
                      type="date" name="date" id="date" className="form-control"
                      value={formData.date} onChange={inputChangeHandler}
                  />
              </div>
              <div className="mb-3">
                  <label htmlFor="time">Hora</label>
                  <input
                      type="time" name="time" id="time" className="form-control"
                      value={formData.time} onChange={inputChangeHandler}
                  />
              </div>
              <div className="mb-3">
                  <label htmlFor="people">Personas</label>
                  <input
                      type="number" name="people" id="people" className="form-control"
                      value={formData.people} onChange={inputChangeHandler}
                  />
              </div>
              <button type="submit" className="btn btn-primary">
                  Reservar
              </button>
          </form>
      </>
  )
}

export default AppointmentForm;