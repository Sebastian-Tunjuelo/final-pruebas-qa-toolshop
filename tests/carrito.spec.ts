import { expect, test } from '../fixtures/toolshop.fixture';
import { CatalogoPage } from '../pages/catalogo.page';
import { CarritoPage } from '../pages/carrito.page';
import { ProductoPage } from '../pages/producto.page';

// CP-03
test('confirma al agregar dos unidades desde el detalle del producto', async ({ page }) => {
  const catalogo = new CatalogoPage(page);
  const producto = new ProductoPage(page);

  await catalogo.abrirProducto('Combination Pliers');
  await producto.elegirCantidad(2);
  await expect(producto.cantidad).toHaveValue('2');
  await producto.agregarAlCarrito();

  await expect(producto.confirmacion).toBeVisible();
});

// CP-06
test('elimina un producto y actualiza el total del carrito', async ({ page }) => {
  const catalogo = new CatalogoPage(page);
  const producto = new ProductoPage(page);
  const carrito = new CarritoPage(page);

  // Precios de prueba documentados en bloque2.md para calcular los totales de forma independiente.
  const precioCombinationPliers = 14.15;
  const precioPliers = 12.01;
  const totalInicial = `$${(precioCombinationPliers + precioPliers).toFixed(2)}`;
  const totalEsperado = `$${precioPliers.toFixed(2)}`;

  await catalogo.abrirProducto('Combination Pliers');
  await producto.agregarAlCarrito();
  await expect(producto.confirmacion).toBeVisible();
  await catalogo.abrirProducto('Pliers');
  await producto.agregarAlCarrito();
  await expect(producto.confirmacion).toBeVisible();

  await carrito.abrir();
  await expect(carrito.filaProducto('Combination Pliers')).toBeVisible();
  await expect(carrito.filaProducto('Pliers')).toBeVisible();
  await expect(carrito.total).toContainText(totalInicial);

  await carrito.eliminarProducto('Combination Pliers');

  await expect(carrito.filaProducto('Combination Pliers')).toHaveCount(0);
  await expect(carrito.filaProducto('Pliers')).toBeVisible();
  await expect(carrito.total).toContainText(totalEsperado);
});
