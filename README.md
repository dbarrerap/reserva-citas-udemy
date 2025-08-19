# Sistema de Reservas en Línea

Este es un proyecto de un sistema de reservas en línea desarrollado con React y Vite. La aplicación permite a los usuarios crear, ver y eliminar reservas.

## Características

*   **Crear Reservas:** Los usuarios pueden reservar especificando fecha, hora y número de personas.
*   **Listar Reservas:** Las reservas existentes se muestran en una lista.
*   **Eliminar Reservas:** Los usuarios pueden eliminar reservas existentes.
*   **Persistencia de Datos:** Las reservas se guardan en el almacenamiento local del navegador, por lo que persisten entre sesiones.
*   **Notificaciones:** Se utilizan alertas para confirmar acciones como la creación y eliminación de reservas.

## Origen del Proyecto

Este proyecto está basado en el "Curso Completo de React" de Alvaro Chirou en Udemy. Se han realizado las siguientes modificaciones y mejoras sobre el proyecto original del curso:

*   **Manejo de Estado con Context API:** Se ha implementado el Context API de React para un manejo de estado global y centralizado de las reservas, en lugar de pasarlo a través de props.
*   **Almacenamiento Offline con `localforage`:** Se utiliza `localforage` para persistir las reservas en el almacenamiento del navegador, mejorando la experiencia de usuario al mantener los datos entre sesiones.
*   **IDs Únicos con `uuid`:** Se ha incorporado la librería `uuid` para la generación de identificadores únicos para cada reserva, evitando posibles colisiones.
*   **Notificaciones con `sweetalert2`:** Se han añadido notificaciones interactivas y amigables con `sweetalert2` para confirmar acciones como la creación y eliminación de reservas.

## Tecnologías Utilizadas

*   **Frontend:**
    *   [React](https://reactjs.org/)
    *   [Vite](https://vitejs.dev/)
    *   [Bootstrap](https://getbootstrap.com/)
*   **Librerías:**
    *   [localforage](https://github.com/localForage/localForage) - para almacenamiento de datos offline.
    *   [SweetAlert2](https://sweetalert2.github.io/) - para notificaciones y alertas.
    *   [uuid](https://github.com/uuidjs/uuid) - para generar identificadores únicos.
    *   [FontAwesome](https://fontawesome.com/) - para iconos.

## Instalación y Uso

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/tu-usuario/appointments.git
    ```
2.  Instala las dependencias:
    ```bash
    cd appointments
    npm install
    ```
3.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```

Abre [http://localhost:5173](http://localhost:5173) (o el puerto que indique Vite) en tu navegador para ver la aplicación.