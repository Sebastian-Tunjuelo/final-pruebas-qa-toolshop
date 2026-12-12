import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

type Fixtures = {
  usuario: { correo: string; contrasena: string };
  sesionIniciada: void;
};

export const test = base.extend<Fixtures>({
  usuario: async ({}, use) => {
    const correo = process.env.TOOLSHOP_EMAIL;
    const contrasena = process.env.TOOLSHOP_PASSWORD;

    if (!correo || !contrasena) {
      throw new Error('Configura TOOLSHOP_EMAIL y TOOLSHOP_PASSWORD para entrar a Toolshop.');
    }

    await use({ correo, contrasena });
  },

  sesionIniciada: [async ({ page, usuario }, use) => {
    await new LoginPage(page).iniciarSesion(usuario.correo, usuario.contrasena);
    await use();
  }, { auto: true }],
});

export { expect } from '@playwright/test';
