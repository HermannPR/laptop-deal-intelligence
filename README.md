# LapScrapper (Laptop Deal Intelligence)

Tablero para decidir si una laptop está realmente en buen precio en México. Junta ofertas de varias tiendas, guarda el historial de precios que observa y calcula si conviene comprar ahora o esperar. Está hecho para uso personal y deja claro de dónde sale cada dato.

Sitio en vivo: https://laptop-deal-intelligence.vercel.app

## Qué hace

- Lista laptops de tiendas mexicanas con filtros por tienda, GPU, procesador, RAM mínima y precio máximo.
- Calcula promedios de 7, 30 y 90 días y el rango histórico a partir de precios observados, no de las etiquetas de descuento de la tienda.
- Da una calificación de oportunidad de precio con su nivel de confianza y una etiqueta de COMPRAR AHORA, CONSIDERAR o ESPERAR.
- Compara el rendimiento de la GPU por cada 1,000 MXN con un indicador aparte (Bang for Buck GPU).
- Tiene una página de detalle por laptop (`/laptops/[id]`).
- Sin variables de Supabase muestra datos de demostración claramente marcados.

## Tecnologías

Next.js y TypeScript para el tablero, Python para el colector, Supabase (Postgres con políticas de acceso por fila) y GitHub Actions para correr la recolección cada seis horas. Se despliega en Vercel.

## Capturas

![Tablero en escritorio](docs/capturas/escritorio.jpg)

![Tablero en móvil](docs/capturas/movil.jpg)

## Cómo correrlo en local

Requisitos: Node.js 22 o más nuevo, Python 3.11 o más nuevo y npm.

```bash
npm install
python -m venv .venv
.venv/Scripts/python -m pip install -e ".[dev]"
copy .env.example .env.local
npm run dev
```

Para probar el colector sin guardar datos:

```bash
python -m collector.cli --source cyberpuerta --dry-run
python -m collector.cli --source decme --dry-run
```

Variables de entorno (ver `.env.example`):

- `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` para el tablero.
- `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` y `COLLECTOR_INGEST_TOKEN` para guardar datos desde el colector. El colector nunca recibe la llave de servicio de Supabase.
- `MELI_ACCESS_TOKEN` para Mercado Libre y `SERPAPI_API_KEY` para el descubrimiento con Google Shopping.

La migración inicial está en `supabase/migrations/202608070001_initial.sql`.

## Pruebas

```bash
npm run lint
npm run typecheck
npm run test:web
npm run build
pytest
ruff check .
```

## Más información

Las fórmulas y límites actuales están en `docs/price-intelligence.md`, `docs/hardware-value.md` y `docs/architecture.md`.

## Límites actuales

- La etiqueta de comprar o esperar solo evalúa el momento del precio. El indicador de GPU es independiente y no toma en cuenta CPU, pantalla ni batería.
- Mercado Libre necesita un token autorizado.
- Google Shopping es solo una vía de descubrimiento y puede mostrar datos desactualizados.
- Los productos de distintas tiendas todavía no se unen de forma automática.

## Licencia

[MIT](LICENSE)
