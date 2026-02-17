import { test, expect } from '@playwright/test';
import { projects } from '../src/data/projects';

test.describe('Portfolio Experience', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
    page.on('pageerror', err => console.log(`BROWSER ERROR: ${err.message}`));

    await page.goto('/');
    // Check if home page container is loaded
    await expect(page.getByTestId('home-page')).toBeAttached();
    // Wait for canvas marker to ensure scene is mounted
    await expect(page.getByTestId('canvas')).toBeAttached({ timeout: 10000 });
  });

  test('should render navigation markers', async ({ page }) => {
    await expect(page.getByTestId('nav-home')).toBeAttached();
    await expect(page.getByTestId('nav-about')).toBeAttached();
    await expect(page.getByTestId('nav-contact')).toBeAttached();
  });

  test('should render project cards matching data', async ({ page }) => {
    for (const project of projects) {
      await expect(page.getByTestId(`project-card-${project.id}`)).toBeAttached();
    }
  });

  test('clicking nav-about sets active state exposed in marker', async ({ page }) => {
    const homeNav = page.getByTestId('nav-home');
    const aboutNav = page.getByTestId('nav-about');

    // Check initial state
    await expect(homeNav).toHaveAttribute('data-active', 'true');
    await expect(aboutNav).toHaveAttribute('data-active', 'false');

    // Click About
    // Use force: true to click even if covered or invisible (but must have size)
    await aboutNav.click({ force: true });

    // Check updated state
    await expect(homeNav).toHaveAttribute('data-active', 'false');
    await expect(aboutNav).toHaveAttribute('data-active', 'true');
  });

  test('mobile viewport -> layout-mode == "stack"', async ({ page, isMobile }) => {
    const layoutMarker = page.getByTestId('layout-mode');
    if (isMobile) {
        await expect(layoutMarker).toHaveAttribute('data-mode', 'stack');
    } else {
        await expect(layoutMarker).toHaveAttribute('data-mode', 'row');
    }
  });
});
