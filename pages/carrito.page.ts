import type { Page } from '@playwright/test';

export class CarritoPage {
  constructor(private readonly page: Page) {}

  get total() {
    return this.page.getByRole('row', { name: /^Total / });
  }

  filaProducto(nombre: string) {
    return this.page.getByRole('row').filter({
      has: this.page.getByText(nombre, { exact: true }),
    });
  }

  async abrir() {
    await this.page.getByRole('link', { name: 'cart', exact: true }).click();
  }

  async eliminarProducto(nombre: string) {
    // Toolshop muestra una X sin nombre accesible para quitar la fila.
    await this.filaProducto(nombre).locator('a.btn-danger').click();
  }
}
