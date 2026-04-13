# Padre Gino's Pizza - Complete Intro to React v9

Idioma: [English](README.md) | Español

Proyecto realizado durante la certificacion **The Complete Intro to React v9** de Frontend Masters:
https://frontendmasters.com/courses/complete-react-v9

Este repositorio implementa una app de pizzeria con React y cubre el flujo completo que propone el curso: setup moderno, componentes, hooks, enrutado, manejo de datos remotos, testing y herramientas de calidad.

## 1. Contexto del curso y que se construyo

De acuerdo con la informacion publica del curso, se trabajan estos bloques:

- Introduccion y fundamentos de React.
- Tooling moderno: Vite, ESLint, Prettier.
- JSX, componentes y estado con hooks.
- Ecosistema React con TanStack Router y TanStack Query.
- Testing con Vitest.
- Cierre con tecnicas y practicas modernas.

En este proyecto se implemento una aplicacion llamada **Padre Gino's Pizza**, orientada a:

- Navegar entre secciones (Home, Contact, Past Orders, Order).
- Consultar datos remotos (pizza del dia y ordenes pasadas).
- Enviar formulario de contacto al backend.
- Mostrar estado global simple de carrito via contexto.
- Probar componentes, hooks y rutas con pruebas unitarias y de navegador.

## 2. Stack tecnico

### Core

- React 18
- React DOM
- TanStack Router
- TanStack Query

### Tooling

- Vite
- ESLint
- Prettier

### Testing

- Vitest
- @testing-library/react
- vitest-browser-react
- Playwright (provider para pruebas browser)
- happy-dom
- vitest-fetch-mock

## 3. Arquitectura del proyecto

```text
src/
  App.jsx                 # entrypoint + RouterProvider + QueryClientProvider
  contexts.jsx            # CartContext
  Header.jsx              # nav y contador de carrito
  Pizza.jsx               # componente de pizza
  Cart.jsx                # render del carrito y total
  PizzaOfTheDay.jsx       # widget de pizza del dia
  usePizzaOfTheDay.jsx    # custom hook con fetch
  usePriceConverter.jsx   # util de formato monetario
  Modal.jsx               # portal para detalle de orden
  ErrorBoundary.jsx       # boundary para errores de render
  api/
    getPastOrders.js      # GET /api/past-orders?page=N
    getPastOrder.js       # GET /api/past-order/:id
    postContact.js        # POST /api/contact
  routes/
    __root.jsx            # layout raiz y providers globales
    index.lazy.jsx        # home
    contact.lazy.jsx      # formulario de contacto
    past.lazy.jsx         # lista paginada + detalle de orden en modal
    order.lazy.jsx        # placeholder actual
  __tests__/
    *.node.test.jsx
    *.browser.test.jsx
```

## 4. Funcionalidades implementadas

### 4.1 Layout y estado global

- En \_\_root.jsx:
  - CartContext.Provider expone estado global del carrito.
  - Header + Outlet + PizzaOfTheDay definen el layout compartido.
  - Se habilitan TanStack Router Devtools y React Query Devtools.

### 4.2 Home y navegacion

- Home (/) con links a:
  - /order
  - /past
  - /contact

### 4.3 Pizza del dia

- usePizzaOfTheDay hace fetch a /api/pizza-of-the-day al montar.
- PizzaOfTheDay muestra estado de carga y luego nombre, descripcion, precio base e imagen.

### 4.4 Ordenes pasadas

- Ruta /past con:
  - Consulta paginada de ordenes (getPastOrders).
  - Consulta de detalle por ID (getPastOrder).
  - Tabla y paginacion (Previous / Next).
  - Detalle en Modal con items, imagen y conversion de precios.
  - Wrapper con ErrorBoundary para seguridad de render.

### 4.5 Contacto

- Ruta /contact con useMutation para envio.
- Envio de nombre, email y mensaje via postContact (POST /api/contact).
- Confirmacion visual al completar envio exitoso.

### 4.6 Carrito

- Header muestra el contador de items usando CartContext.
- Cart lista items, calcula total y formatea moneda en USD.

## 5. Testing realizado

El proyecto incluye pruebas en dos ambientes:

- \*.node.test.jsx (happy-dom) para componentes/hooks sin navegador real.
- \*.browser.test.jsx (Playwright + Chromium) para validaciones mas cercanas al navegador.

Casos cubiertos:

- Render de Header con contador de carrito (0 y 3 items).
- Comportamiento de Pizza (atributos de imagen y fallback).
- Snapshots de Cart (vacio y con items).
- Hook usePizzaOfTheDay (estado inicial + llamada API).
- Flujo de envio del formulario de contacto y payload esperado.

## 6. Scripts disponibles

```bash
npm run dev         # servidor de desarrollo con Vite
npm run build       # build de produccion
npm run preview     # previsualizar build
npm run lint        # linting
npm run format      # formateo con prettier en src
npm run test        # pruebas con Vitest
npm run test:ui     # Vitest UI
npm run coverage    # cobertura de pruebas
```

## 7. Requisitos y ejecucion local

1. Instalar dependencias:

```bash
npm install
```

2. Levantar frontend:

```bash
npm run dev
```

3. Asegurar backend/API local en http://localhost:3000.

La configuracion de Vite incluye proxy para:

- /api -> http://localhost:3000
- /public -> http://localhost:3000

## 8. Relacion con la certificacion

Este repositorio refleja de forma practica los objetivos de la certificacion:

- Construir una app real con React moderno.
- Entender el flujo de datos y side effects con hooks.
- Integrar herramientas del ecosistema profesional (Router, Query, Vite, ESLint, Prettier).
- Validar comportamiento con pruebas automatizadas.

Nota: la ruta /order aun aparece como placeholder (Hello /order!), por lo que esta version puede representar una etapa intermedia o parcial del proyecto completo del curso.

## 9. Autor

Santiago Marin
