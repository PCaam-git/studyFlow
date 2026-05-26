# Memoria técnica de studyFlow

Esta memoria amplía la información presentada en el [README principal](../README.md) y recoge las decisiones técnicas, de diseño y de desarrollo adoptadas durante la creación de `studyFlow`.

`studyFlow` es una aplicación React conectada a un backend Spring Boot de soporte para permitir la consulta e inscripción en talleres formativos y el seguimiento administrativo de las inscripciones.

## 1. Estructura del repositorio

```text
studyFlow/
├── .github/
│   └── workflows/
│       └── frontend-tests.yml       # Validación automática del frontend
│
├── backend/
│   ├── src/main/
│   ├── .env.sample
│   ├── docker-compose.yml
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── auth/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.sample
│   ├── package.json
│   └── vite.config.ts
│
├── docs/
│   └── memoria-tecnica.md
│
├── .gitignore
└── README.md
```

## 2. Arquitectura y flujo de datos

La aplicación sigue una arquitectura frontend sencilla y separada por responsabilidades:

```text
Página React
→ Servicio API mediante fetch
→ Backend Spring Boot
→ MariaDB
```

### Organización del frontend

| Carpeta | Responsabilidad |
|---|---|
| auth/ | Sesión global, autenticación y control de acceso |
| components/ | Componentes reutilizables como Header, LoadingSpinner, SummaryCard y ErrorMessage |
| pages/ | Pantallas asociadas a cada ruta |
| services/ | Peticiones HTTP al backend |
| types/ | Contratos TypeScript de autenticación, talleres e inscripciones |
| utils/ | Funciones puras de filtrado, ordenación, formato, métricas y sus pruebas |

## 3. Endpoints consumidos

El frontend consume únicamente los endpoints que necesitaba para el alcance de studyFlow:

| Método | Endpoint | Uso en la aplicación | Acceso desde interfaz |
|---|---|---|---|
| POST | /users | Registro de usuario | Público |
| POST | /auth/login | Inicio de sesión JWT | Público |
| GET | /workshops | Listado de talleres | Panel USER |
| GET | /workshops/{id} | Detalle completo de taller | Panel USER |
| POST | /registrations | Crear inscripción de una plaza | USER autenticado |
| GET | /users/{id}/registrations | Consultar inscripciones propias | USER autenticado |
| GET | /registrations | Consultar todas las inscripciones | ADMIN autenticado |

## 4. Decisiones técnicas principales

### 4.1. Backend reutilizado mediante copia independiente

Para evitar cualquier impacto sobre el Proyecto de Fin de Grado original, trabajé con una copia independiente del backend de EnajenArte.

La copia utiliza:

- nombre de aplicación propio;
- base de datos independiente studyflow_db;
- configuración Docker independiente;
- datos locales de demostración.

El backend lo uso únicamente como API de soporte para autenticación, talleres e inscripciones.

### 4.2. Base de datos independiente

La aplicación utiliza una base de datos específica:

```text
studyflow_db
```

Esta decisión evita que mis pruebas o modificaciones alteren los datos o la estructura del proyecto original.

### 4.3. Alcance del backend de soporte

El backend copiado conserva entidades y endpoints que venían de EnajenArte, pero el frontend de studyFlow consume solo las operaciones que he listado antes.

Los tests heredados del backend los eliminé porque pertenecían al proyecto original y no estaban adaptados al alcance ni a la configuración independiente de studyFlow.

El testing que presento se ha implementado sobre la lógica del frontend que realmente he desarrollado.

### 4.4. Autenticación JWT y persistencia de sesión

El inicio de sesión obtiene un token JWT desde el backend. El frontend guarda la sesión en localStorage y la recupera desde AuthContext al arrancar la aplicación.

Esta solución me permite:

- mantener la sesión tras recargar la página;
- proteger rutas privadas;
- distinguir accesos USER y ADMIN;
- incluir el token en peticiones protegidas.

En un entorno real de producción sería mejor usar cookies httpOnly y gestionar mejor la expiración del token. Para esta versión académica prioricé una implementación sencilla y clara.

### 4.5. Context API solo para autenticación

El estado global lo uso únicamente para:

- usuario autenticado;
- token;
- rol;
- login y logout.

Los talleres, inscripciones y filtros los mantengo en el estado local de cada página, porque solo los necesito dentro de sus respectivos dashboards.

### 4.6. Servicios API separados

Separé las peticiones al backend de las páginas React en:

```text
authApi.ts
workshopApi.ts
registrationApi.ts
```

Así los componentes se centran en mostrar información y gestionar interacciones, mientras los servicios se encargan de la comunicación HTTP.

### 4.7. Inscripción desde el detalle

La inscripción no se ofrece directamente desde la tabla de talleres. El usuario debe acceder primero al detalle completo y luego decidir si inscribirse.

Tomé esta decisión para evitar inscripciones sin contexto y para que la página de detalle tenga un sentido real dentro del flujo.

### 4.8. Prevención de inscripciones duplicadas

Al cargar un detalle, la aplicación comprueba las inscripciones reales del usuario.

| Situación | Interfaz |
|---|---|
| Taller no inscrito | Muestra Inscribirme |
| Taller ya inscrito | Muestra Inscrito/a en este taller y oculta el botón |

La decisión no depende de la ruta desde la que se accede, sino de los datos actuales del backend.

## 5. Decisiones de diseño UX/UI

### 5.1. Dashboard diferenciado por rol

Los dos paneles mantienen coherencia visual, pero no repiten la misma estructura genérica.

#### Panel USER

El elemento prioritario es:

```text
Tu próximo taller
```

Este bloque ayuda al usuario a localizar rápidamente su siguiente actividad.

#### Panel ADMIN

El elemento prioritario es:

```text
Pagos pendientes
```

Este bloque permite detectar inscripciones que requieren seguimiento administrativo.

### 5.2. Aplicación de principios Gestalt

| Principio | Aplicación en studyFlow |
|---|---|
| Proximidad | Filtros, tablas y métricas relacionadas se agrupan en secciones claras |
| Región común | Cada bloque funcional se presenta dentro de una tarjeta delimitada |
| Figura-fondo | Superficies blancas sobre fondo neutro y bloques destacados puntuales |
| Semejanza | Botones y enlaces comparten color de acción principal |
| Jerarquía | Solo un bloque destacado domina cada panel |

## 6. Flujo de desarrollo y control de versiones

Desarrollé el proyecto con un flujo basado en Gitflow simplificado:

| Rama | Función |
|---|---|
| main | Rama estable de entrega |
| develop | Integración del desarrollo validado |
| feature/* | Desarrollo aislado por funcionalidad |

Cada bloque lo desarrollé en una rama independiente y lo integré en develop mediante Pull Request después de comprobarlo.

### 6.1. Pull Requests realizados

| PR | Rama | Objetivo | Resultado |
|---:|---|---|---|
| `#1` | `feature/frontend-inicial` | Crear navegación base, Home, login y registro | Estructura inicial del frontend |
| `#2` | `feature/auth-front` | Implementar autenticación y control de acceso por rol | Acceso privado diferenciado |
| `#3` | `feature/user-dashboard` | Crear panel de usuario, detalle e inscripción | Flujo principal `USER` |
| `#4` | `feature/admin-dashboard` | Crear panel administrativo | Seguimiento global de inscripciones |
| `#5` | `feature/estilo` | Aplicar estilos y ajustes UX/UI iniciales | Base visual y mejoras de composición |
| `#6` | `feature/unit-test` | Incorporar tests unitarios | 16 pruebas superadas |

### 6.2. Integración continua

En la fase final del proyecto se ha incorporado un workflow de GitHub Actions para validar automáticamente el frontend en los Pull Requests dirigidos a `develop` o `main`.

El workflow ejecuta

```text
pnpm install --frozen-lockfile
pnpm run lint
pnpm run test
pnpm run build
```

Antes de integrar las funcionalidades principales hice comprobaciones manuales y, en la fase de testing, validaciones automatizadas:

```text
pnpm run test
pnpm run lint
pnpm run build
```

## 7. Uso crítico de inteligencia artificial

Usé inteligencia artificial como apoyo durante el desarrollo.

### Usos que hice

- analizar el enunciado y reducir el alcance funcional;
- comparar alternativas iniciales de proyecto;
- orientarme paso a paso sobre estructura frontend y consumo del backend;
- revisar errores de configuración y compilación;
- revisar decisiones UX/UI;
- preparar casos de prueba unitarios;
- corregir la redacción de documentación técnica.

Revisé todas las propuestas antes de incorporarlas. Por ejemplo, descarté una pantalla intermedia de acceso no autorizado por no aportar utilidad al flujo; corregí la acción de inscripción al detectar que aparecía también en talleres ya inscritos; y rechacé una primera propuesta cromática por resultar visualmente pesada.

## 8. Limitaciones y mejoras futuras

La versión actual la he desarrollado con un alcance reducido y controlado.

| Mejora futura | Motivo |
|---|---|
| Usar cookies httpOnly para la autenticación | Mayor seguridad en un entorno real |
| Gestionar expiración del token en frontend | Evitar sesiones caducadas visualmente |
| Permitir seleccionar número de plazas | Ampliar el flujo de inscripción |
| Añadir gestión administrativa de pagos | Pasar de solo consulta a gestión real |
| Incluir script SQL con datos de demostración | Mejorar reproducibilidad al defender el proyecto |
| Incorporar pruebas E2E | Validar flujos completos con backend real |
