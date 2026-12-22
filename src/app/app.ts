import { Component, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';
import { LanguageService } from './services/lenguage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <a href="#main-content" class="skip-link">{{ t('a11y.skip') }}</a>

    <app-navbar />

    <main id="main-content">
      <router-outlet />
    </main>

    <app-footer />
  `,
  styles: [
    `
      main {
        display: block;
        padding-top: 5rem; /* altura del navbar (h-20) */
        min-height: 60vh;
      }

      .skip-link {
        position: absolute;
        left: -9999px;
        top: 0;
        z-index: 100;
        padding: 0.75rem 1.25rem;
        border-radius: 0 0 0.75rem 0;
        background: linear-gradient(90deg, #22d3ee, #a78bfa);
        color: #06070d;
        font-weight: 600;
        font-size: 0.875rem;
        transition: left 0.2s ease;
      }

      .skip-link:focus {
        left: 0;
      }
    `,
  ],
})
export class AppComponent {
  private languageService = inject(LanguageService);
  private titleService = inject(Title);

  constructor() {
    // Actualizar el título cuando cambia el idioma
    effect(() => {
      const lang = this.languageService.getLang()();
      const title =
        lang === 'en' ? 'Portfolio | Isaac Salazar' : 'Portafolio | Isaac Salazar';
      this.titleService.setTitle(title);
    });
  }

  t(key: string): string {
    return this.languageService.translate(key);
  }
}
