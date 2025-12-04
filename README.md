# Travel Dream - Frontend (React)

Proyecto frontend minimalista preparado para autenticación JWT contra un **backend Django**.

## Configuración rápida

1. Copiar `.env.example` a `.env` y ajustar la URL de backend:
```
REACT_APP_API_BASE_URL=http://localhost:8000
```

2. Instalar dependencias:
```
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Iniciar la app:
```
npm start
```

## Endpoints esperados en el backend (Django)
- `POST /auth/login` -> recibe `{ "email": "...", "password": "..." }` y devuelve `{ "token": "<jwt>" }`
- `GET /auth/me` -> recibe header `Authorization: Bearer <token>` y devuelve info del usuario `{ "id": ..., "email": "...", ... }`
- Recursos (opcionales, usadas por las cards):
  - `GET /vuelos`
  - `GET /hoteles`
  - `GET /paquetes`
  - `GET /actividades`
  - `GET /alquiler-autos`

Si las rutas tu backend usan otro path (p.ej. `/api/auth/login`), actualizá `src/config.js`.

## Notas
- `AuthContext` valida token en mount llamando a `/auth/me`.
- Las páginas de `src/pages/*` intentan hacer fetch a los endpoints; si falla, usan mock data.
- Diseño minimalista con Tailwind.

