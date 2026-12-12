import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

const API_REGISTRO = 'https://api.practicesoftwaretesting.com/users/register';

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

    // Toolshop reinicia su base de datos cada hora: registra la cuenta si falta (201) y sigue si ya existe (409).
    const respuesta = await fetch(API_REGISTRO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        first_name: 'QA',
        last_name: 'Toolshop',
        email: correo,
        password: contrasena,
      }),
    });

    if (respuesta.status !== 201 && respuesta.status !== 409) {
      throw new Error(`No se pudo asegurar la cuenta en Toolshop (HTTP ${respuesta.status}).`);
    }

    await use({ correo, contrasena });
  },

  sesionIniciada: [async ({ page, usuario }, use) => {
    await new LoginPage(page).iniciarSesion(usuario.correo, usuario.contrasena);
    await use();
  }, { auto: true }],
});

export { expect } from '@playwright/test';
