import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../services/lenguage.service';
import { RevealDirective } from '../../directives/reveal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, RevealDirective],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent {
  private languageService = inject(LanguageService);

  skills = [
    { name: 'JavaScript', icon: 'fab fa-js' },
    { name: 'TypeScript', icon: 'fas fa-code' },
    { name: 'Angular', icon: 'fab fa-angular' },
    { name: 'Laravel', icon: 'fab fa-laravel' },
    { name: '.NET', icon: 'fab fa-microsoft' },
    { name: 'Python', icon: 'fab fa-python' },
    { name: 'MySQL', icon: 'fas fa-database' },
    { name: 'Power BI', icon: 'fas fa-chart-bar' },
    { name: 'Git', icon: 'fab fa-git-alt' },
  ];

  /** Pasos del proceso de trabajo (solo claves de traducción). */
  process = [
    { title: 'process.1.title', desc: 'process.1.desc' },
    { title: 'process.2.title', desc: 'process.2.desc' },
    { title: 'process.3.title', desc: 'process.3.desc' },
    { title: 'process.4.title', desc: 'process.4.desc' },
  ];

  getRoute(path: string): string {
    return this.languageService.getRoute(path);
  }

  getCvPath(): string {
    return this.languageService.getCvPath();
  }

  getCvFileName(): string {
    return this.languageService.getCvFileName();
  }

  t(key: string): string {
    return this.languageService.translate(key);
  }
}
