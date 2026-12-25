import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it('muestra el botón de la escuela en el menú', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const enlace = (fixture.nativeElement as HTMLElement).querySelector('.nav-escuela');
    expect(enlace?.getAttribute('href')).toBe('/escuela');
  });

  it('muestra la landing en la página de inicio', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'El campo tiene futuro',
    );
  });
});
