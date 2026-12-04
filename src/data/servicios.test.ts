import { expect, test } from 'vitest';
import { servicios, enlaceWhatsapp, colones, serviciosPath } from './servicios';

test('los dos idiomas tienen los mismos paquetes, precios y ejemplos', () => {
  const forma = (l: 'es' | 'en') => servicios[l].paquetes.map(p => [p.id, p.from, p.featured ?? false, p.example?.image ?? null, p.includes.length]);
  expect(forma('en')).toEqual(forma('es'));
  expect(servicios.en.process).toHaveLength(servicios.es.process.length);
  expect(servicios.en.faq).toHaveLength(servicios.es.faq.length);
});

test('paquetes y precios de entrada', () => {
  expect(servicios.es.paquetes.map(p => [p.id, p.from])).toEqual([
    ['pagina', 120000], ['catalogo', 350000], ['reservas', 400000], ['medida', undefined],
  ]);
  expect(servicios.es.paquetes.filter(p => p.featured).map(p => p.id)).toEqual(['catalogo']);
});

test('los ejemplos apuntan a páginas de detalle del idioma correcto', () => {
  for (const p of servicios.es.paquetes) if (p.example) expect(p.example.href).toMatch(/^\/proyectos\//);
  for (const p of servicios.en.paquetes) if (p.example) expect(p.example.href).toMatch(/^\/en\/projects\//);
});

test('enlace de WhatsApp con el mensaje escrito', () => {
  expect(enlaceWhatsapp('Hola Marco')).toBe('https://wa.me/50686877280?text=Hola%20Marco');
  expect(servicios.es.whatsappPackageText('Catálogo con WhatsApp')).toContain('«Catálogo con WhatsApp»');
});

test('formato de colones', () => {
  expect(colones(120000)).toBe('₡120 000');
  expect(colones(20000)).toBe('₡20 000');
});

test('rutas de la página', () => {
  expect(serviciosPath('es')).toBe('/servicios/');
  expect(serviciosPath('en')).toBe('/en/services/');
});

test('sin emojis, sin ubicación y sin palabras técnicas para el cliente', () => {
  const texto = JSON.stringify(servicios, (_k, v) => (typeof v === 'function' ? v('x') : v));
  expect(texto).not.toMatch(/\p{Extended_Pictographic}/u);
  expect(texto).not.toMatch(/Costa Rica|Alajuela|Heredia/);
  expect(texto).not.toMatch(/\b(React|Django|API|backend|frontend|stack)\b/i);
});
