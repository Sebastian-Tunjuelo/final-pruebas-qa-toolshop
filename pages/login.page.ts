import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async iniciarSesion(correo: string, contrasena: string) {
    await this.page.goto('/auth/login');
    await this.page.getByLabel('Email address').fill(correo);
    await this.page.getByLabel('Password *', { exact: true }).fill(contrasena);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
    await expect(this.page).toHaveURL(/\/account\/?$/);
  }
}
