import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  framework: "nextjs",
  // Las migraciones de la base se aplican solo en producción: un preview no debe tocar la base real.
  // Si una migración falla, el build falla y la versión anterior sigue sirviendo.
  buildCommand: 'if [ "$VERCEL_ENV" = "production" ]; then npx prisma migrate deploy; fi && next build',
  // La sincronización con Autosolar corre en GitHub Actions (.github/workflows/sincronizar-autosolar.yml):
  // aquí gastaba casi toda la CPU del plan Hobby. Queda la limpieza de datos (plazos de la política de privacidad),
  // a las 06:00 UTC = 01:00 en Colombia, una hora después de la sincronización.
  crons: [{ path: "/api/cron/retention", schedule: "0 6 * * *" }],
};
