import { test, expect } from '@playwright/test';

test('servicios en español: paquetes, WhatsApp y ejemplos', async ({ page }) => {
  await page.goto('/servicios/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('WhatsApp');
  await expect(page.locator('.paquete')).toHaveCount(4);
  await expect(page.locator('#paquete-pagina .price')).toContainText('₡120 000');
  await expect(page.locator('#paquete-medida .price')).toContainText('Se cotiza');
  await expect(page.locator('#paquete-catalogo .badge')).toBeVisible();
  await expect(page.locator('#paquete-reservas .time')).toContainText('3 a 5 semanas');
  await expect(page.locator('.time-note')).toContainText('aproximados');
  const consulta = page.locator('#paquete-catalogo').getByRole('link', { name: /Consultar/ });
  await expect(consulta).toHaveAttribute('href', /^https:\/\/wa\.me\/50686877280\?text=.*Cat%C3%A1logo/);
  await expect(page.locator('#paquete-catalogo .example')).toHaveAttribute('href', '/proyectos/garaje-ruta/');
  await expect(page.locator('.wa-float')).toBeVisible();
  await page.locator('details').first().locator('summary').click();
  await expect(page.locator('details').first().locator('p')).toBeVisible();
});

test('servicios en inglés y enlace desde el pie', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer').getByRole('link', { name: 'Servicios' }).click();
  await expect(page).toHaveURL(/\/servicios\/$/);
  await page.goto('/en/services/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#paquete-catalogo .example')).toHaveAttribute('href', '/en/projects/garaje-ruta/');
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', 'https://marcovinir.dev/servicios/');
});

test('servicios sin scroll horizontal en el celular', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/servicios/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('quiz: 4 preguntas y un resumen con el paquete recomendado', async ({ page }) => {
  await page.goto('/servicios/');
  const quiz = page.locator('#quiz');
  await expect(quiz).toBeVisible();
  await expect(quiz.locator('.step:visible .progress')).toHaveText('Pregunta 1 de 4');
  await quiz.getByRole('button', { name: /Vendo productos/ }).click();
  await quiz.getByRole('button', { name: /Solo por Facebook/ }).click();
  await quiz.getByRole('button', { name: '← Anterior' }).click();
  await quiz.getByRole('button', { name: /Solo por Facebook/ }).click();
  await quiz.getByRole('button', { name: /Ya lo intenté/ }).click();
  await quiz.getByRole('button', { name: /Recibir más consultas/ }).click();
  await expect(quiz.locator('.result-title')).toHaveText('Te recomiendo: Catálogo con WhatsApp');
  await expect(quiz.locator('.result-price')).toContainText('350 000');
  await expect(quiz.locator('.notes li')).toHaveCount(2);
  await expect(quiz.locator('.result-wa')).toHaveAttribute('href', /wa\.me\/50686877280\?text=.*una%20tienda/);
  await expect(quiz.locator('.result-see')).toHaveAttribute('href', '#paquete-catalogo');
  await quiz.getByRole('button', { name: 'Volver a empezar' }).click();
  await expect(quiz.locator('.step:visible .progress')).toHaveText('Pregunta 1 de 4');
});
