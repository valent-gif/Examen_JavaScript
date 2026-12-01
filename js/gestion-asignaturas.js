class gestionAsignaturas extends HTMLElement {
    connectedCallback() {
        const template = document.getElementById('tpl-gestion-asignaturas');
        const contenido = template.content.cloneNode(true);
        this.innerHTML = '';
        this.appendChild(contenido);

        this.codigoEditando = null;

        this.configurarPermisos();
        this.mostrarAsignaturas();
        this.agregarEventos();
    }

    configurarPermisos() {
        const usuarioActivo = typeof obtenerSesion === 'function' ? obtenerSesion() : null;
        const btnUsuarios = this.querySelector('#nav-usuarios');
        // Solo el cargo Administrativo puede ver el botón de Usuarios
        if (usuarioActivo && usuarioActivo.cargo !== 'Administrativo' && btnUsuarios) {
            btnUsuarios.style.display = 'none';
        }
    }

    mostrarAsignaturas() {
        const tbody = this.querySelector('#tabla-asignaturas-body');
        if (!tbody) return;

        const asignaturas = obtenerAsignaturas();
        tbody.innerHTML = '';

        asignaturas.forEach((asignatura) => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${asignatura.codigo}</td>
                <td>${asignatura.nombre}</td>
                <td>${asignatura.descripcion}</td>
                <td>${asignatura.creditos}</td>
                <td>
                    <button type="button" class="btn-editar-asignatura" data-codigo="${asignatura.codigo}">Editar</button>
                    <button type="button" class="btn-eliminar-asignatura" data-codigo="${asignatura.codigo}">Eliminar</button>
                </td>
            `;
            tbody.appendChild(fila);
        });
    }
     agregarEventos() {
        const formAsignatura = this.querySelector('#form-asignatura');
        const tbody = this.querySelector('#tabla-asignaturas-body');}
        this.querySelector('#nav-usuarios')?.addEventListener('click', () => {
            mostrarVista('usuarios');
        });

        this.querySelector('#nav-asignaturas')?.addEventListener('click', () => {
            mostrarVista('asignaturas');
        });

        this.querySelector('#nav-examenes')?.addEventListener('click', () => {
            mostrarVista('examenes');
        });

        this.querySelector('#btn-cerrar-sesion')?.addEventListener('click', () => {
            cerrarSesion();
            mostrarVista('login');
        });
        
        
customElements.define('gestion-asignaturas', gestionAsignaturas);