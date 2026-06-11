# Registro de Pagos — Guía de instalación

## Estructura del proyecto
```
pagos-app/
├── public/
│   └── index.html         ← La página web
├── functions/
│   └── api/
│       └── [[route]].js   ← El backend (API)
├── schema.sql             ← Las tablas de la base de datos
├── wrangler.toml          ← Configuración de Cloudflare
└── README.md
```

---

## Paso 1 — Sube el proyecto a GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `pagos-app`
3. Selecciona **Private** (privado)
4. Clic en **Create repository**
5. En la página que aparece, haz clic en **"uploading an existing file"**
6. Arrastra TODOS los archivos de esta carpeta (manteniendo la estructura de carpetas)
7. Clic en **Commit changes**

---

## Paso 2 — Crea la base de datos D1 en Cloudflare

1. Ve a https://dash.cloudflare.com
2. En el menú izquierdo: **Workers & Pages** → **D1 SQL Database**
3. Clic en **Create database**
4. Nombre: `pagos-db`
5. Clic en **Create**
6. Una vez creada, **copia el "Database ID"** (lo necesitas en el Paso 4)
7. Ve a la pestaña **Console** dentro de tu base de datos
8. Pega y ejecuta el contenido del archivo `schema.sql`
9. Clic en **Execute** — deberías ver que se crearon las tablas

---

## Paso 3 — Conecta GitHub con Cloudflare Pages

1. En Cloudflare: **Workers & Pages** → **Create** → **Pages**
2. Clic en **Connect to Git**
3. Conecta tu cuenta de GitHub y selecciona el repositorio `pagos-app`
4. En **Build settings**:
   - Framework preset: **None**
   - Build command: *(dejar vacío)*
   - Build output directory: `public`
5. Clic en **Save and Deploy**

---

## Paso 4 — Conecta la base de datos a tu página

1. En tu proyecto de Pages en Cloudflare, ve a **Settings** → **Functions**
2. Baja hasta **D1 database bindings**
3. Clic en **Add binding**
   - Variable name: `DB`
   - D1 database: selecciona `pagos-db`
4. Clic en **Save**
5. Ve a **Deployments** y haz clic en **Retry deployment** (o hace un nuevo deploy)

---

## Paso 5 — Actualiza el wrangler.toml

1. Abre el archivo `wrangler.toml`
2. Reemplaza `REEMPLAZA_CON_TU_DATABASE_ID` con el ID que copiaste en el Paso 2
3. Sube el archivo actualizado a GitHub (en GitHub, edita el archivo directamente)
4. Cloudflare se actualiza automáticamente

---

## ¡Listo!

Tu página estará disponible en:
`https://pagos-app.pages.dev`

Cada vez que quieras actualizar la app, solo sube los archivos modificados a GitHub y Cloudflare los despliega automáticamente.
