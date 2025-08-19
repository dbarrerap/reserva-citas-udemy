import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import AppointmentForm from "./components/AppointmentForm.jsx";
import {AppointmentProvider} from "./contexts/AppointmentProvider.jsx";
import {AppointmentList} from "./components/AppointmentList.jsx";

function App() {


  return (
    <AppointmentProvider>
      <div className="container">
          <h1>Sistema de Reserva en Linea</h1>
          <AppointmentForm />
          <hr/>
          <AppointmentList />
      </div>
    </AppointmentProvider>
  )
}

export default App
