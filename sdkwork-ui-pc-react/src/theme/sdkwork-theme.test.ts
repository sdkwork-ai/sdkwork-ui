import { describe, expect, it } from 'vitest';
import {
  SDKWORK_DARK_THEME,
  SDKWORK_LIGHT_THEME,
  createSdkworkTheme,
  createThemeCssVariables,
} from './sdkwork-theme';

describe('sdkwork theme', () => {
  it('creates a semantic theme with SDKWORK defaults and brand overrides', () => {
    const theme = createSdkworkTheme({
      colorMode: 'dark',
      brand: {
        primary: '#2563eb',
      },
    });

    expect(theme.colorMode).toBe('dark');
    expect(theme.brand.primary).toBe('#2563eb');
    expect(theme.surface.canvas).toBe(SDKWORK_DARK_THEME.surface.canvas);
    expect(theme.radius.panel).toBe(SDKWORK_DARK_THEME.radius.panel);
  });

  it('converts theme tokens into CSS variables for runtime theming', () => {
    const variables = createThemeCssVariables(SDKWORK_LIGHT_THEME);

    expect(variables['--sdk-color-brand-primary']).toBe(SDKWORK_LIGHT_THEME.brand.primary);
    expect(variables['--sdk-color-surface-canvas']).toBe(SDKWORK_LIGHT_THEME.surface.canvas);
    expect(variables['--sdk-radius-panel']).toBe(SDKWORK_LIGHT_THEME.radius.panel);
  });

  it('uses SDKWORK shell surfaces with the lobster accent as the default PC reference style', () => {
    const theme = createSdkworkTheme({
      preset: 'sdkwork',
      colorMode: 'dark',
    });

    expect(theme.surface.panel).toBe(SDKWORK_DARK_THEME.surface.panel);
    expect(theme.radius.control).toBe(SDKWORK_DARK_THEME.radius.control);
    expect(theme.brand.primary).toBe('#ef4444');
  });

  it('supports the explicit tech-blue SDKWORK accent for the classic blue variant', () => {
    const theme = createSdkworkTheme({
      preset: 'sdkwork',
      colorMode: 'dark',
      themeColor: 'tech-blue',
    });

    expect(theme.brand.primary).toBe(SDKWORK_DARK_THEME.brand.primary);
  });

  it('supports the orange SDKWORK accent for the warm commerce variant', () => {
    const dark = createSdkworkTheme({
      preset: 'sdkwork',
      colorMode: 'dark',
      themeColor: 'orange',
    });
    const light = createSdkworkTheme({
      preset: 'sdkwork',
      colorMode: 'light',
      themeColor: 'orange',
    });

    expect(dark.brand.primary).toBe('#f97316');
    expect(light.brand.primary).toBe('#ea580c');
    expect(light.brand.primaryHover).toBe('#c2410c');
    expect(dark.surface.canvas).toBe(SDKWORK_DARK_THEME.surface.canvas);
  });

  it('supports SDKWORK preset with deep token overrides', () => {
    const theme = createSdkworkTheme({
      preset: 'sdkwork',
      colorMode: 'light',
      brand: {
        primary: '#0f766e',
      },
      radius: {
        panel: '2rem',
      },
    });

    expect(theme.surface.panel).toBe(SDKWORK_LIGHT_THEME.surface.panel);
    expect(theme.brand.primary).toBe('#0f766e');
    expect(theme.radius.panel).toBe('2rem');
  });
});
