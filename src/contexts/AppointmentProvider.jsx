import { AppointmentContext } from './AppointmentContext.js'
import { useEffect, useState} from "react";
import localforage from "localforage";
import Swal from 'sweetalert2'

export const AppointmentProvider = ({ children }) => {
    const initialAppointment = {
        id: null,
        date: '',
        time: '',
        people: 1
    }
    const [appointments, setAppointments] = useState([])

    const addAppointment = (appointment) => {
        setAppointments((prev) => [...prev, appointment])
        Swal.fire('Nueva Reserva', 'Reserva almacenada exitosamente', 'success')
    }

    const deleteAppointment = (id) => {
        Swal.fire({
            titleText: "Eliminar Reserva",
            text: "Esta seguro desea eliminar la reserva?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
            cancelButtonText: "Cancelar",
        }).then(result => {
            if (result.isConfirmed) {
                setAppointments(appointments.filter(appointment => appointment.id !== id))
                Swal.fire('Reserva Eliminada', 'La reserva ha sido eliminada exitosamente', 'success')
            }
        })
    }

    // Primera carga. Items en almacenamiento offline o un array vacio
    useEffect(() => {
        localforage.getItem("appointments").then(appointments => {
            setAppointments(appointments || []);
        })
    }, [])

    // Con cada cambio en appointments, reescribir almacenamiento offline
    useEffect(() => {
        localforage.setItem("appointments", appointments);
    }, [appointments])

    return (
        <AppointmentContext.Provider value={{ appointments, addAppointment, initialAppointment, deleteAppointment }}>
            {children}
        </AppointmentContext.Provider>
    )
}