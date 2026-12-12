import type { Page } from '@playwright/test';

export class CatalogoPage {
  constructor(private readonly page: Page) {}

  async abrirProducto(nombre: string) {
    await this.page.goto('/');
    await this.page.getByRole('heading', { name: nombre, exact: true }).click();
  }
}
