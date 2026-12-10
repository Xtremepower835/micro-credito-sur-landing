import { describe, it, expect } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.cwd());

describe('build output', () => {
  it('build con VITE_APP_VERSION=abc1234 genera "Versión: abc1234"', () => {
    rmSync(resolve(root, 'dist'), { recursive: true, force: true });
    execSync('node scripts/build.js', {
      cwd: root,
      stdio: 'pipe',
      env: { ...process.env, VITE_APP_VERSION: 'abc1234' }
    });
    const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
    expect(html).toContain('Versión: abc1234');
  });

  it('valor por defecto es "dev"', () => {
    rmSync(resolve(root, 'dist'), { recursive: true, force: true });
    const env = { ...process.env };
    delete env.VITE_APP_VERSION;
    delete env.APP_VERSION;
    execSync('node scripts/build.js', { cwd: root, stdio: 'pipe', env });
    const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
    expect(html).toContain('Versión: dev');
  });

  it('existe dist/arquitectura.html', () => {
    rmSync(resolve(root, 'dist'), { recursive: true, force: true });
    const env = { ...process.env };
    delete env.VITE_APP_VERSION;
    delete env.APP_VERSION;
    execSync('node scripts/build.js', { cwd: root, stdio: 'pipe', env });
    expect(existsSync(resolve(root, 'dist/arquitectura.html'))).toBe(true);
  });

  it('HTML incluye "Micro Crédito Sur" y secciones propuesta, servicios y contacto', () => {
    rmSync(resolve(root, 'dist'), { recursive: true, force: true });
    const env = { ...process.env };
    delete env.VITE_APP_VERSION;
    delete env.APP_VERSION;
    execSync('node scripts/build.js', { cwd: root, stdio: 'pipe', env });
    const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
    expect(html).toContain('Micro Crédito Sur');
    expect(html).toContain('id="propuesta"');
    expect(html).toContain('id="servicios"');
    expect(html).toContain('id="contacto"');
  });
});
