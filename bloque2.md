# Bloque 2: Exploración y diseño de casos de prueba — HU-07

- **Aplicación bajo prueba:** Toolshop con errores (`https://with-bugs.practicesoftwaretesting.com`)
- **Historia de usuario:** **HU-07 — Encontrar productos y gestionar el carrito**
  > Como cliente registrado de Toolshop, quiero encontrar productos, agregarlos al carrito, cambiar sus cantidades y eliminarlos, para comprar exactamente lo que necesito.
- **Cuenta usada en la exploración:** Cuenta propia registrada de prácticas en Toolshop con errores (sin usar la cuenta de demostración).

## Criterios de aceptación (HU-07)

| ID | Criterio de aceptación |
|---|---|
| **CA1** | El listado de productos se puede ordenar y filtrar por precio para encontrar lo que se busca. |
| **CA2** | Desde la página de un producto, el cliente puede elegir la cantidad y agregarlo al carrito. |
| **CA3** | Al agregar un producto, el sistema confirma la acción al cliente. |
| **CA4** | El ícono del carrito refleja los productos agregados. |
| **CA5** | El carrito muestra cada producto con su precio y el total de la compra. |
| **CA6** | El cliente puede eliminar productos del carrito. |
| **CA7** | La cantidad de un producto no puede superar un límite razonable. |

---

## 1. Preguntas al Product Owner

Al analizar **HU-07** y sus siete criterios de aceptación, se identificaron reglas ambiguas o incompletas que deben aclararse con el Product Owner antes de dar por definitivos ciertos resultados esperados:

### Sobre CA1 (Ordenar y filtrar por precio)
1. **Opciones de ordenamiento:** ¿Qué criterios de ordenamiento deben estar soportados y validados como obligatorios (solo precio ascendente/descendente o también nombre A–Z/Z–A y calificación CO₂)?
2. **Extremos del rango de precio:** ¿El filtro por rango de precio es inclusivo en ambos extremos (`precio >= mínimo` y `precio <= máximo`) o estricto?
3. **Combinación y resultados vacíos:** ¿Debe poder combinarse el filtro por rango de precio con el ordenamiento simultáneamente? ¿Qué mensaje debe mostrarse si ningún producto cumple el rango seleccionado?

### Sobre CA2 y CA7 (Cantidad y "límite razonable")
4. **Valor exacto del límite razonable:** El criterio indica que la cantidad *"no puede superar un límite razonable"*, pero no define el número. ¿Cuál es el máximo exacto permitido (por ejemplo, `10`, `50`, `99` o el stock disponible del producto)?
5. **Alcance y consistencia del límite:** ¿El límite aplica por cada referencia de producto o sobre el total de unidades del carrito? ¿Debe ser idéntico tanto en la página de detalle del producto como al editar la cantidad dentro del carrito?
6. **Comportamiento al exceder o ingresar valores inválidos:** Cuando el cliente intenta ingresar una cantidad superior al máximo (o `0`, números negativos o decimales), ¿el sistema debe rechazar la operación sin agregar nada al carrito, deshabilitar el botón `Add to cart` o ajustar automáticamente al máximo y notificarlo?

### Sobre CA3 (Confirmación al agregar)
7. **Formato y duración de la confirmación:** ¿Qué tipo de confirmación se espera (toast/alerta temporal, mensaje en línea o modal), qué texto exacto debe mostrar y cuánto tiempo mínimo debe permanecer visible para el usuario?

### Sobre CA4 (Ícono del carrito)
8. **Regla de conteo del badge:** ¿El número sobre el ícono del carrito debe mostrar la **suma total de unidades** (ej. 2 unidades de un producto + 1 de otro = `3`) o la **cantidad de productos distintos** (ej. `2`)? ¿Debe actualizarse de inmediato sin recargar la página?

### Sobre CA5 (Precios y total del carrito)
9. **Desglose y cálculo del total:** En cada fila del carrito, ¿debe mostrarse tanto el precio unitario como el subtotal de línea (`precio unitario × cantidad`)? ¿El total de la compra incluye impuestos o envío, o corresponde únicamente a la suma de subtotales?

### Sobre CA6 y cambio de cantidad (HU-07)
10. **Eliminación y cantidad cero:** ¿Eliminar un producto del carrito debe ser inmediato o pedir confirmación? ¿Qué mensaje/estado debe mostrarse cuando se elimina el último producto del carrito? Si el usuario cambia la cantidad de una línea a `0` desde el carrito, ¿debe eliminarse el producto automáticamente o mostrarse un error de validación?

> **Nota sobre supuestos provisionales:** Mientras el Product Owner no responda las reglas abiertas de CA4 y CA7, los casos de prueba toman como referencia observable el comportamiento esperado en una tienda estándar (contador por unidades totales y rechazo/restricción ante cantidades inválidas o excesivas), marcando explícitamente la dependencia con la respuesta del PO.

---

## 2. Casos de prueba

### Matriz de cobertura

| ID | Tipo | Criterios cubiertos | Automatizado en Bloque 3 | Bugs asociados en `with-bugs` |
|---|---|---|---|---|
| **CP-01** | Positivo | CA1 | No | BUG-01 |
| **CP-02** | Positivo | CA1 | No | BUG-02 |
| **CP-03** | Positivo | CA2, CA3 | **Sí** (`tests/carrito.spec.ts`) | BUG-03 |
| **CP-04** | Positivo | CA4 | No | — *(pasa el conteo, pero dispara BUG-03 al agregar)* |
| **CP-05** | Positivo | CA5, HU-07 (cambio de cantidad) | No | BUG-04 |
| **CP-06** | Positivo | CA5, CA6 | **Sí** (`tests/carrito.spec.ts`) | BUG-04, BUG-05 |
| **CP-07** | Negativo | CA2, CA7, HU-07 | No | BUG-06 |
| **CP-08** | Negativo / Frontera | CA7 | No | BUG-06, BUG-07 |

---

### CP-01 — Ordenar el catálogo por precio de menor a mayor
- **ID:** `CP-01`
- **Título:** Ordenar el listado de productos por precio ascendente (`Price (Low - High)`)
- **Precondiciones:**
  - El cliente está registrado y ha iniciado sesión en Toolshop.
  - Se encuentra en la página principal del catálogo (`/`).
- **Pasos:**
  1. Ubicar el selector de ordenamiento en el panel izquierdo del catálogo.
  2. Seleccionar la opción `Price (Low - High)`.
  3. Observar el orden de los precios visibles en las tarjetas de productos de la primera página.
- **Datos de prueba:**
  - Opción seleccionada: `Price (Low - High)`.
  - Referencia de precios mínimos del catálogo: `Phillips Screwdriver` (`$4.92`), `Slip Joint Pliers` (`$9.17`), `Thor Hammer` (`$11.14`).
- **Resultado esperado:** El listado se recarga ordenando los productos de menor a mayor precio (`$4.92`, `$9.17`, `$11.14`, ...), cumpliendo que cada producto mostrado tenga un precio menor o igual al siguiente.

---

### CP-02 — Filtrar el catálogo por un rango de precio específico
- **ID:** `CP-02`
- **Título:** Filtrar productos por rango de precio `$1` a `$15`
- **Precondiciones:**
  - El cliente está registrado y ha iniciado sesión en Toolshop.
  - Se encuentra en el catálogo principal (`/`) sin filtros previos aplicados.
- **Pasos:**
  1. Ubicar el control deslizante `Price Range` en el panel izquierdo.
  2. Ajustar el rango con mínimo `1` y máximo `15`.
  3. Esperar la actualización del listado y verificar los precios de todos los productos visibles.
- **Datos de prueba:**
  - Rango de precio: `$1` – `$15`.
  - Productos dentro del rango: `Combination Pliers` (`$14.15`), `Pliers` (`$12.01`), `Slip Joint Pliers` (`$9.17`).
  - Producto fuera del rango: `Bolt Cutters` (`$48.41`).
- **Resultado esperado:** El listado muestra únicamente productos cuyo precio está dentro del rango `$1` a `$15` (incluidos `Combination Pliers` y `Pliers`), y excluye productos por encima de `$15` como `Bolt Cutters` (`$48.41`).

---

### CP-03 — Elegir cantidad y confirmar adición desde el detalle del producto *(Automatizado en Bloque 3)*
- **ID:** `CP-03`
- **Título:** Confirmar la acción al elegir dos unidades de un producto y agregarlo al carrito
- **Precondiciones:**
  - El cliente está registrado y autenticado en Toolshop.
  - El carrito está vacío.
- **Pasos:**
  1. Abrir el catálogo principal (`/`) y seleccionar el producto `Combination Pliers`.
  2. En el campo de cantidad (`Quantity`), ingresar `2`.
  3. Verificar que el campo refleje el valor `2`.
  4. Hacer clic en el botón `Add to cart`.
- **Datos de prueba:**
  - Producto: `Combination Pliers` (precio unitario: `$14.15`).
  - Cantidad: `2`.
- **Resultado esperado:** El sistema agrega las `2` unidades al carrito y muestra de forma visible una notificación de confirmación indicando que el producto fue agregado (`Product added to shopping cart.`), sin mensajes de error.

---

### CP-04 — Verificar actualización del ícono del carrito con múltiples unidades y referencias
- **ID:** `CP-04`
- **Título:** Reflejar en el ícono del carrito los productos y unidades agregadas
- **Precondiciones:**
  - El cliente está registrado y autenticado en Toolshop.
  - El carrito está vacío.
- **Pasos:**
  1. Abrir `Combination Pliers`, establecer la cantidad en `2` y pulsar `Add to cart`.
  2. Observar el indicador numérico sobre el ícono del carrito en la barra de navegación.
  3. Volver al catálogo, abrir `Pliers`, mantener cantidad `1` y pulsar `Add to cart`.
  4. Observar nuevamente el indicador numérico sobre el ícono del carrito.
- **Datos de prueba:**
  - Producto 1: `Combination Pliers`, cantidad `2`.
  - Producto 2: `Pliers`, cantidad `1`.
- **Resultado esperado:** Tras el primer agregado el ícono del carrito muestra `2`; tras agregar `Pliers` muestra `3` inmediatamente sin recargar la página *(sujeto a confirmación del PO en la Pregunta 8 sobre conteo por unidades totales vs referencias distintas)*.

---

### CP-05 — Cambiar la cantidad en el carrito y verificar recálculo de precios y total
- **ID:** `CP-05`
- **Título:** Modificar la cantidad de un producto en el carrito y comprobar subtotal y total
- **Precondiciones:**
  - El cliente está registrado y autenticado en Toolshop.
  - El carrito contiene `Combination Pliers` (cantidad `2`, precio `$14.15`) y `Pliers` (cantidad `1`, precio `$12.01`), con total inicial `$40.31`.
- **Pasos:**
  1. Abrir el carrito desde el ícono de navegación.
  2. Verificar los precios unitarios, subtotales de línea y total inicial (`$40.31`).
  3. En la fila de `Pliers`, cambiar el campo `Quantity` de `1` a `3` y confirmar con `Enter`.
  4. Verificar el nuevo subtotal de cada línea y el total general de la compra.
- **Datos de prueba:**
  - `Combination Pliers`: `2 × $14.15 = $28.30`.
  - `Pliers` (antes): `1 × $12.01 = $12.01` → Total inicial: `$40.31`.
  - `Pliers` (después): `3 × $12.01 = $36.03` → Total esperado: `$28.30 + $36.03 = $64.33`.
- **Resultado esperado:** Cada fila muestra su precio unitario y subtotal correcto (`$28.30` para `Combination Pliers` y `$36.03` para `Pliers`), el total general se actualiza a `$64.33` y el ícono del carrito refleja `5` unidades.

---

### CP-06 — Eliminar un producto del carrito y verificar actualización del total *(Automatizado en Bloque 3)*
- **ID:** `CP-06`
- **Título:** Eliminar un producto del carrito y comprobar que permanece el otro y el total se actualiza
- **Precondiciones:**
  - El cliente está registrado y autenticado en Toolshop.
  - El carrito contiene `Combination Pliers` (cantidad `1`, precio `$14.15`) y `Pliers` (cantidad `1`, precio `$12.01`).
- **Pasos:**
  1. Abrir el carrito desde el enlace del ícono del carrito.
  2. Comprobar que aparecen las filas de `Combination Pliers` y `Pliers` y que el total inicial es `$26.16` (`$14.15 + $12.01`).
  3. Hacer clic en el botón de eliminar (`X`) correspondiente a la fila de `Combination Pliers`.
  4. Comprobar las filas visibles restantes y el nuevo total del carrito.
- **Datos de prueba:**
  - Producto a eliminar: `Combination Pliers` (`$14.15`, cantidad `1`).
  - Producto que permanece: `Pliers` (`$12.01`, cantidad `1`).
  - Total inicial esperado: `$26.16`.
  - Total final esperado tras la eliminación: `$12.01`.
- **Resultado esperado:** La fila de `Combination Pliers` desaparece del carrito, la fila de `Pliers` permanece visible y el total de la compra se actualiza exactamente a `$12.01`.

---

### CP-07 — Intentar ingresar una cantidad inválida (negativa o cero) *(Escenario negativo)*
- **ID:** `CP-07`
- **Título:** Rechazar cantidad negativa (`-2`) al editar un producto dentro del carrito
- **Precondiciones:**
  - El cliente está registrado y autenticado en Toolshop.
  - El carrito contiene `Combination Pliers` (cantidad `2`) y `Pliers` (cantidad `1`).
- **Pasos:**
  1. Abrir el carrito.
  2. En la fila de `Pliers`, reemplazar la cantidad por `-2` y presionar `Enter`.
  3. Observar el valor del campo, los mensajes de validación y el total mostrado.
- **Datos de prueba:**
  - Producto editado: `Pliers` (`$12.01`).
  - Cantidad inválida: `-2`.
- **Resultado esperado:** El sistema rechaza la cantidad negativa, muestra un mensaje de validación claro o restaura una cantidad válida (`>= 1`), y mantiene consistentes el campo de cantidad, el subtotal, el total general y el contador del carrito.

---

### CP-08 — Intentar agregar una cantidad que supera el límite permitido *(Escenario negativo / frontera)*
- **ID:** `CP-08`
- **Título:** Impedir agregar una cantidad excesiva (`9999`) por encima del límite razonable
- **Precondiciones:**
  - El cliente está registrado y autenticado en Toolshop.
  - Se encuentra en la página de detalle de `Bolt Cutters`.
- **Pasos:**
  1. Abrir el detalle del producto `Bolt Cutters`.
  2. Ingresar `9999` en el campo `Quantity`.
  3. Hacer clic en `Add to cart`.
  4. Observar el mensaje mostrado, el valor del campo de cantidad y el contador del carrito.
- **Datos de prueba:**
  - Producto: `Bolt Cutters` (`$48.41`).
  - Cantidad fuera de límite: `9999` *(pendiente confirmación del máximo exacto por el PO en la Pregunta 4; la aplicación declara en su interfaz un tope de `99` en detalle y `10` en carrito)*.
- **Resultado esperado:** El sistema informa claramente el límite máximo permitido, impide agregar `9999` unidades y no agrega cantidades sin confirmación explícita del usuario ni muestra errores genéricos de fallo del servidor *(comportamiento final sujeto a la Pregunta 6 al PO)*.

---

## 3. Reporte de errores (Toolshop con errores)

Todos los defectos siguientes fueron reproducidos desde estado limpio con un usuario registrado en `https://with-bugs.practicesoftwaretesting.com` y contrastados contra los criterios de aceptación de HU-07.

---

### BUG-01 — El ordenamiento por precio funciona de manera invertida
- **Criterio / Caso relacionado:** CA1 / `CP-01`
- **Severidad:** Alta
- **Pasos para reproducir:**
  1. Iniciar sesión en `https://with-bugs.practicesoftwaretesting.com` e ir al catálogo principal (`/`).
  2. En el selector de ordenamiento del panel izquierdo (etiquetado `Sorth`), seleccionar `Price (Low - High)`.
  3. Revisar los precios de los primeros productos mostrados.
- **Resultado esperado:** Los productos se muestran ordenados de menor a mayor precio (iniciando por `Phillips Screwdriver` a `$4.92`, `Slip Joint Pliers` a `$9.17`, etc.).
- **Resultado obtenido:** El selector envía `price,desc` y muestra los productos ordenados de **mayor a menor precio**: `Cordless Drill 20V` (`$125.23`), `Cordless Drill 18V` (`$119.24`), `Random Orbit Sander` (`$100.79`). Al elegir `Price (High - Low)` ocurre el error inverso (ordena de menor a mayor). *(El mismo defecto invertido ocurre en `Name (A - Z)` y `Name (Z - A)`).*
- **Captura de pantalla:**

![BUG-01 Ordenamiento por precio invertido](evidencias/bug-01-orden-precio-invertido.png)

---

### BUG-02 — El filtro de rango de precio ignora el límite superior y muestra productos fuera del rango
- **Criterio / Caso relacionado:** CA1 / `CP-02`
- **Severidad:** Alta
- **Pasos para reproducir:**
  1. Iniciar sesión en `https://with-bugs.practicesoftwaretesting.com` e ir al catálogo principal (`/`).
  2. Ubicar el deslizador `Price Range` en el panel izquierdo.
  3. Mover el extremo máximo hacia la izquierda hasta fijar el rango en `1 - 15`.
  4. Revisar los productos que permanecen en pantalla.
- **Resultado esperado:** Solo se muestran productos con precio entre `$1` y `$15`, excluyendo cualquier producto más costoso como `Bolt Cutters` (`$48.41`).
- **Resultado obtenido:** Aunque el control indica `1 - 15`, la aplicación envía la petición `GET /products?between=price,1` omitiendo el precio máximo, y continúa mostrando `Bolt Cutters` con precio `$48.41`.
- **Captura de pantalla:**

![BUG-02 Filtro de rango de precio no excluye productos mayores al máximo](evidencias/bug-02-filtro-precio-no-filtra.png)

---

### BUG-03 — Al agregar un producto al carrito se muestra un mensaje de error en lugar de confirmación
- **Criterio / Caso relacionado:** CA2, CA3 / `CP-03`
- **Severidad:** Alta
- **Pasos para reproducir:**
  1. Iniciar sesión en `https://with-bugs.practicesoftwaretesting.com`.
  2. Abrir el detalle del producto `Combination Pliers`.
  3. Ingresar `2` en el campo de cantidad.
  4. Hacer clic en el botón `Add to cart`.
- **Resultado esperado:** Aparece una notificación positiva confirmando que el producto fue agregado al carrito (`Product added to shopping cart.`).
- **Resultado obtenido:** El producto sí se agrega al carrito (el badge del carrito se actualiza a `2`), pero aparece una alerta roja de error con el texto `Oeps, something went wrong.` (con error tipográfico incluido), confundiendo al cliente sobre si la acción falló.
- **Captura de pantalla:**

![BUG-03 Mensaje de error al agregar producto al carrito](evidencias/bug-03-confirmacion-error-agregar.png)

---

### BUG-04 — El carrito muestra `$00.00` en el subtotal de cada producto y duplica el encabezado `Total`
- **Criterio / Caso relacionado:** CA5 / `CP-05`, `CP-06`
- **Severidad:** Alta
- **Pasos para reproducir:**
  1. Iniciar sesión en `https://with-bugs.practicesoftwaretesting.com`.
  2. Agregar `2` unidades de `Combination Pliers` (`$14.15`) y `1` unidad de `Pliers` (`$12.01`) al carrito.
  3. Hacer clic en el ícono del carrito para abrir `/#/checkout`.
  4. Revisar los encabezados de la tabla y la columna `Total` de cada fila.
- **Resultado esperado:** Cada producto muestra su subtotal correcto (`$28.30` para `Combination Pliers` y `$12.01` para `Pliers`), el total general es `$40.31` y la tabla no tiene encabezados duplicados.
- **Resultado obtenido:** Todas las líneas de producto muestran `$00.00` en la columna `Total` a pesar de tener precio unitario y cantidad mayores a cero, y la columna de encabezado `Total` aparece duplicada sobre el botón de eliminar.
- **Captura de pantalla:**

![BUG-04 Subtotal por producto en $00.00 y encabezado Total duplicado](evidencias/bug-04-subtotal-carrito-cero.png)

---

### BUG-05 — El botón de eliminar producto (`X`) en el carrito no elimina el artículo
- **Criterio / Caso relacionado:** CA6 / `CP-06`
- **Severidad:** Crítica
- **Pasos para reproducir:**
  1. Iniciar sesión en `https://with-bugs.practicesoftwaretesting.com`.
  2. Agregar `Combination Pliers` (`2` unidades) y `Pliers` (`1` unidad) al carrito.
  3. Abrir el carrito (`/#/checkout`), confirmando total `$40.31` y badge `3`.
  4. Hacer clic en el botón rojo `X` de la fila `Combination Pliers`.
- **Resultado esperado:** La fila `Combination Pliers` desaparece del carrito, permanece únicamente `Pliers`, el total baja a `$12.01` y el ícono del carrito actualiza su contador a `1`.
- **Resultado obtenido:** Al pulsar el botón `X` no ocurre ninguna acción ni se envía petición al backend: `Combination Pliers` sigue en el carrito, el total permanece en `$40.31` y el ícono sigue mostrando `3`.
- **Captura de pantalla:**

![BUG-05 Botón eliminar en carrito no elimina el producto](evidencias/bug-05-eliminar-producto-carrito.png)

---

### BUG-06 — El campo de cantidad en el carrito acepta valores negativos sin validación y aplica un límite inconsistente (`10`)
- **Criterio / Caso relacionado:** CA5, CA7, HU-07 / `CP-07`, `CP-08`
- **Severidad:** Alta
- **Pasos para reproducir:**
  1. Con `Combination Pliers` (`2` unidades) y `Pliers` (`1` unidad) en el carrito (`/#/checkout`), ingresar `9999` en la cantidad de `Pliers` y presionar `Enter`.
  2. Observar que el campo cambia silenciosamente a `10` (total `$148.40`, badge `12`), sin mostrar ningún aviso y contradiciendo el máximo `99` del detalle de producto.
  3. Luego ingresar `-2` en el campo de cantidad de `Pliers` y presionar `Enter`.
- **Resultado esperado:** El sistema rechaza `-2` con un mensaje de validación claro y mantiene coherencia entre el límite máximo en el detalle y en el carrito, así como entre la cantidad visible, el total y el contador del ícono.
- **Resultado obtenido:** El campo deja escrito `-2` sin mostrar error de validación, mientras el total queda congelado en `$148.40` y el contador del carrito en `12`, generando información contradictoria en pantalla.
- **Captura de pantalla:**

![BUG-06 Cantidad negativa permitida en carrito y total desincronizado](evidencias/bug-06-cantidad-negativa-carrito.png)

---

### BUG-07 — Al superar el límite en el detalle del producto (`9999`), igual agrega `99` unidades y muestra un error genérico
- **Criterio / Caso relacionado:** CA7, CA3 / `CP-08`
- **Severidad:** Media
- **Pasos para reproducir:**
  1. Iniciar sesión en `https://with-bugs.practicesoftwaretesting.com` (con `12` unidades previas en el carrito).
  2. Abrir el detalle del producto `Bolt Cutters`.
  3. Escribir `9999` en el campo de cantidad y hacer clic en `Add to cart`.
- **Resultado esperado:** El sistema advierte que se superó el límite máximo permitido y detiene la adición para que el usuario corrija la cantidad (sin disparar mensajes de error genéricos).
- **Resultado obtenido:** Aunque muestra la advertencia amarilla `You can order at most 99 of this product.`, simultáneamente cambia el campo a `99`, **agrega igualmente las 99 unidades al carrito** (el badge sube de `12` a `111`) y dispara además el toast rojo `Oeps, something went wrong.`.
- **Captura de pantalla:**

![BUG-07 Límite de cantidad en detalle agrega 99 unidades y dispara error](evidencias/bug-07-limite-cantidad-detalle.png)

---

### Observaciones adicionales de interfaz detectadas durante la exploración
Además de los defectos funcionales vinculados a HU-07, durante el recorrido por `with-bugs.practicesoftwaretesting.com` se observaron defectos visibles de interfaz/sesión:
- En la barra superior, incluso con sesión iniciada correctamente, el menú de usuario muestra `User Data not found` y el logo de la tienda aparece roto.
- Errores tipográficos en controles visibles: `Sorth` (en lugar de `Sort`), `Serch` (en lugar de `Search`), `Contakt` (en lugar de `Contact`) y `Reltded products` (en lugar de `Related products`).
- En la página de detalle, los botones `Add to cart` y `Add to favourites` aparecen parcialmente superpuestos.
