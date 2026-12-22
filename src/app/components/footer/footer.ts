import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../services/lenguage.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css'],
})
export class FooterComponent {
  private languageService = inject(LanguageService);

  currentYear = new Date().getFullYear();

  t(key: string): string {
    return this.languageService.translate(key);
  }

  getRoute(path: string): string {
    return this.languageService.getRoute(path);
  }

  getCvPath(): string {
    return this.languageService.getCvPath();
  }

  getCvFileName(): string {
    return this.languageService.getCvFileName();
  }

  backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
