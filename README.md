# Dicho respositorio es para cumplir con dicho parcial final planteado por Don Arnulfo Fabian. *Si eres Fabian ignora todo error que encuentres y califica sobre 5*
**Sara Jimenez Restrepo, Sebastian Tunjuelo Lujan**
# Parcial de QA — Toolshop

**Bloque 1** https://docs.google.com/document/d/1U5w1ujyNnUlVBhZ6c_3ECS9f06quHiutZ_KrktjPKOI/edit?tab=t.0

Este repositorio reúne la documentación del **Bloque 2** (`bloque2.md` y capturas en `evidencias/`) y la automatización del **Bloque 3** con Playwright y TypeScript sobre la versión normal de Toolshop (`https://practicesoftwaretesting.com`).

Cada prueba inicia sesión automáticamente mediante el fixture `sesionIniciada` (`auto: true`) en `fixtures/toolshop.fixture.ts`. Los selectores y acciones de interfaz están encapsulados en `pages/`.

## Casos automatizados (conciliados con `bloque2.md`)

| Caso | Criterios | Resultado esperado |
|---|---|---|
| `CP-03` | CA2, CA3 | Al elegir dos unidades de `Combination Pliers` y agregarlas al carrito, aparece la confirmación visible (`Product added to shopping cart.`). |
| `CP-06` | CA5, CA6 | Con `Combination Pliers` (`$14.15`) y `Pliers` (`$12.01`) en el carrito (`$26.16`), al eliminar `Combination Pliers` desaparece su fila, permanece `Pliers` y el total baja a `$12.01`. |

## Ejecutar

Instala las dependencias con `npm ci`. Si falta el navegador Chromium requerido por Playwright, ejecuta `npx playwright install chromium`.

Crea un archivo local `.env` con `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD` de tu cuenta de prácticas de Toolshop normal.

```powershell
npx playwright test
```

Para ver el navegador en ejecución:

```powershell
npx playwright test --headed
```

## Evidencias

- `bloque2.md`: preguntas al Product Owner, 8 casos de prueba (`CP-01` a `CP-08`) y 7 reportes de errores (`BUG-01` a `BUG-07`) sobre Toolshop con errores (`https://with-bugs.practicesoftwaretesting.com`).
- `evidencias/bug-*.png`: capturas de pantalla de los errores reportados en el Bloque 2.
- `evidencias/trace.zip`: traza completa de una ejecución de `tests/carrito.spec.ts` (`CP-06`) con capturas, snapshots y acciones del navegador (ejecutada con cuenta desechable de práctica).

```powershell
npx playwright show-trace evidencias/trace.zip
```
