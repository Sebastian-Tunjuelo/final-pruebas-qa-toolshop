import type { Page } from '@playwright/test';

export class ProductoPage {
  constructor(private readonly page: Page) {}

  get cantidad() {
    return this.page.getByRole('spinbutton', { name: 'Quantity' });
  }

  get confirmacion() {
    return this.page.getByRole('alert').filter({ hasText: 'Product added to shopping cart.' });
  }

  async elegirCantidad(cantidad: number) {
    await this.cantidad.fill(String(cantidad));
  }

  async agregarAlCarrito() {
    await this.page.getByRole('button', { name: 'Add to cart', exact: true }).click();
  }
}
