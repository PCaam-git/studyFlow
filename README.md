# STUDYFLOW

`studyFlow` es una aplicación web privada desarrollada para que los usuarios de EnajenArte puedan consultar e inscribirse en talleres formativos, así como revisar sus próximas formaciones. Además, las administradoras disponen de un panel de seguimiento de las inscripciones registradas, las plazas reservadas y los pagos pendientes.

Este proyecto nace como parte de la asignatura Desarrollo de Interfaces. El frontend lo he construido con React y TypeScript, mientras que el backend es una copia independiente de una API Spring Boot correspondiente al proyecto de Enajenarte, utilizada únicamente como soporte para la autenticación, la consulta de talleres y las inscripciones.

## 1. Propósito del proyecto

Con studyFlow, una persona registrada puede consultar talleres formativos, ver su información completa, inscribirse y luego revisar en qué talleres participa.

También he incluido un panel administrativo para consultar y hacer seguimiento de todas las inscripciones.

El proyecto no intenta replicar toda la plataforma EnajenArte. He reducido el alcance a un flujo claro, sencillo y defendible:

```text
Autenticación
→ Consulta de talleres
→ Detalle del taller
→ Inscripción
→ Seguimiento personal o administrativo
```

## 2. Perfiles de acceso

He definido tres situaciones de uso diferentes:

| Perfil | Acceso | Funcionalidad |
|---|---|---|
| Visitante | Home, login y registro | Conocer la aplicación, iniciar sesión o crear una cuenta |
| Usuario registrado (USER) | Panel personal y detalle de talleres | Consultar talleres, filtrar, ordenar, inscribirse y revisar sus inscripciones |
| Administrador (ADMIN) | Panel administrativo | Consultar inscripciones globales, métricas y pagos pendientes |

### Redirecciones por rol

| Situación | Resultado |
|---|---|
| Login correcto como USER | Redirección a /dashboard |
| Login correcto como ADMIN | Redirección a /admin |
| Usuario sin sesión intenta acceder a una ruta privada | Redirección a /login |
| USER intenta acceder a /admin | Redirección a /dashboard |
| ADMIN intenta acceder a /dashboard | Redirección a /admin |

## 3. Funcionalidades implementadas

### 3.1. Funcionalidades públicas

- Página inicial de presentación.
- Registro de nuevos usuarios.
- Inicio de sesión contra el backend real.
- Persistencia de sesión al recargar o volver a abrir el navegador.
- Cierre de sesión.

### 3.2. Panel de usuario

El usuario autenticado dispone de un panel personal con:

- resumen del número de talleres disponibles;
- resumen del número de inscripciones personales;
- bloque destacado con su próximo taller inscrito;
- listado de talleres;
- búsqueda por nombre;
- filtro por modalidad online o presencial;
- ordenación por fecha;
- listado de sus propias inscripciones;
- acceso al detalle completo de cada taller.

### 3.3. Detalle e inscripción a talleres

Desde el detalle de un taller, el usuario puede consultar:

- nombre;
- descripción;
- fecha y hora;
- duración;
- modalidad;
- ponente;
- precio;
- capacidad máxima;
- estado actual.

La inscripción se realiza desde la pantalla de detalle y corresponde siempre a una plaza, con estado inicial de pago pendiente.

Si el usuario ya está inscrito en el taller, la interfaz no le vuelve a mostrar la opción de inscribirse, sino que le indica:

```text
Inscrito/a en este taller
```

### 3.4. Panel administrativo

El administrador dispone de un panel orientado a consulta y seguimiento:

- número de inscripciones registradas;
- número total de plazas reservadas;
- número de pagos pendientes;
- tabla global de inscripciones;
- búsqueda por usuario o taller;
- filtro por estado de pago;
- ordenación por nombre de taller.

El panel administrativo no implementa operaciones CRUD ni modificación de pagos, porque esas funcionalidades están planteadas para trabajarlas en la aplicación completa de Enajenarte.

## 4. Tecnologías utilizadas

### Frontend

| Tecnología | Uso |
|---|---|
| React | Construcción de la interfaz |
| TypeScript | Tipado de datos, servicios y componentes |
| Vite | Creación y ejecución del proyecto frontend |
| React Router | Navegación y rutas protegidas |
| Context API | Gestión global de sesión y autenticación |
| Fetch API | Comunicación con el backend |
| Vitest | Ejecución de pruebas unitarias |
| jsdom | Entorno DOM preparado para pruebas React |
| Testing Library | Entorno preparado para posibles pruebas de componentes |

### Backend de soporte

| Tecnología | Uso |
|---|---|
| Java 21 | Lenguaje del backend |
| Spring Boot | API REST |
| Spring Security + JWT | Autenticación y autorización |
| JPA / Hibernate | Persistencia |
| MariaDB | Base de datos |
| Docker Compose | Ejecución local de MariaDB |

### Desarrollo y validación

| Herramienta | Uso |
|---|---|
| Git y GitHub | Control de versiones |
| Gitflow simplificado | Organización del desarrollo por ramas |
| Pull Requests | Integración progresiva en develop |
| GitHub Actions | Validación automática del frontend en PR |

## 5. Requisitos previos

Para ejecutar el proyecto en local necesitas:

| Herramienta | Uso |
|---|---|
| Java 21 | Ejecutar backend Spring Boot |
| Docker Desktop | Ejecutar MariaDB |
| Node.js 22 | Ejecutar frontend y validaciones automáticas |
| pnpm 10 | Instalar dependencias y ejecutar comandos frontend |
| Git | Control de versiones |

## 6. Variables de entorno

Los archivos .env reales no se suben al repositorio. Incluyo archivos .env.sample como plantilla.

### Backend

Desde la raíz del proyecto:

```powershell
Copy-Item .\backend\.env.sample .\backend\.env
```

El archivo se usa para la configuración local de Docker y la base de datos.

### Frontend

```powershell
Copy-Item .\frontend\.env.sample .\frontend\.env
```

Contenido esperado:

```properties
VITE_API_URL=http://localhost:8080
```

Esta variable le indica al frontend hacia dónde debe llamar al backend.

## 7. Ejecución del proyecto

La aplicación necesita tres procesos: base de datos, backend y frontend.

### 7.1. Levantar la base de datos

Desde la carpeta backend:

```powershell
docker compose up -d
```

MariaDB queda disponible para el backend con la configuración local.

### 7.2. Levantar el backend

Desde la carpeta backend:

```powershell
.\mvnw.cmd spring-boot:run
```

El backend se ejecuta en:

```text
http://localhost:8080
```

### 7.3. Levantar el frontend

Desde la carpeta frontend: 

```powershell
pnpm install
pnpm run dev
```

El frontend se ejecuta normalmente en:

```text
http://localhost:5173
```

## 8. Datos locales de demostración

Durante el desarrollo usé datos locales preparados en studyflow_db para probar ambos roles y los flujos principales.

### Usuarios de demostración

| Rol | Usuario | Contraseña |
|---|---|---|
| USER | user.studyflow | User1234 |
| ADMIN | admin.studyflow | admin1234 |

> Estas credenciales pertenecen únicamente a los datos locales de demostración del proyecto y no corresponden a ningún entorno real.

### Datos funcionales utilizados

- cuatro talleres formativos;
- dos presenciales y dos online;
- inscripciones asociadas al usuario de demostración;
- pagos pendientes visibles desde el panel administrativo.

Los datos de demostración los preparé con Postman.

> La base de datos no se inicializa automáticamente con estos registros. Para reproducir exactamente la demostración es necesario crear previamente los usuarios, talleres e inscripciones indicados.

## 9. Testing unitario

Incorporé pruebas unitarias automatizadas sobre la lógica crítica de los dashboards.

### Entorno de testing

| Herramienta | Uso |
|---|---|
| Vitest | Ejecución de pruebas |
| jsdom | Entorno preparado para componentes React |
| Testing Library | Base preparada para pruebas de interfaz |
| jest-dom | Matchers orientados al DOM |

### Ejecutar los tests

Desde la carpeta frontend:

```powershell
pnpm run test
```

### Resultado obtenido

```text
Test Files  1 passed (1)
Tests       16 passed (16)
```

### Funcionalidades cubiertas

| Función probada | Comportamiento comprobado |
|---|---|
| Filtrado de talleres | Búsqueda por nombre |
| Filtrado de talleres | Modalidad online / presencial |
| Ordenación de talleres | Fecha ascendente y descendente |
| Próximo taller | Obtención de la siguiente inscripción futura |
| Inscripciones administrativas | Búsqueda por usuario o taller |
| Inscripciones administrativas | Filtro por estado de pago |
| Inscripciones administrativas | Ordenación por taller |
| Métricas administrativas | Suma de plazas reservadas |
| Métricas administrativas | Conteo de pagos pendientes |
| Formato visible | Fechas y estados traducidos |

Las pruebas usan datos ficticios con la misma estructura que las respuestas del backend, por lo que son rápidas, repetibles y no tocan la base de datos real.

### Validaciones adicionales del frontend

```powershell
pnpm run lint
pnpm run build
```

## 10. Integración continua con GitHub Actions

El repositorio incluye un workflow de GitHub Actions que valida automáticamente el frontend cuando se crea o actualiza un Pull Request hacia develop o main.

El workflow ejecuta:

```bash
pnpm install --frozen-lockfile
pnpm run lint
pnpm run test
pnpm run build
```

Esto me permite comprobar antes de integrar nada que:

- el código sigue las reglas de lint;
- los tests siguen pasando;
- la aplicación compila correctamente para producción.

Además, puedo lanzar el workflow manualmente desde GitHub Actions si lo necesito.

## 11. Autora y contexto académico

Proyecto desarrollado por Patricia Caamaño para la asignatura Desarrollo de Interfaces del ciclo de Desarrollo de Aplicaciones Multiplataforma.

Mi objetivo fue construir una aplicación funcional y sencilla, aplicando React, consumo de API, autenticación, dashboards diferenciados, diseño UX/UI, testing automatizado y un flujo organizado de control de versiones.

## Documentación ampliada

La memoria técnica completa del proyecto, incluyendo decisiones de arquitectura, UX/UI, testing, control de versiones y uso crítico de inteligencia artificial, se encuentra en:

[Consultar memoria técnica](./docs/memoria-tecnica.md)
