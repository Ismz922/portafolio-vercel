import { Component, ElementRef, HostListener, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/lenguage.service';
import { RevealDirective } from '../../directives/reveal';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css'],
})
export class ProjectsComponent {
  private languageService = inject(LanguageService);

  /** Panel del lightbox: se enfoca al abrir para que Escape y el foco funcionen. */
  @ViewChild('modalPanel', { static: false }) modalPanel?: ElementRef<HTMLDivElement>;

  currentImageIndex: { [key: number]: number } = {};

  modalOpen = false;
  modalImage = '';
  modalTitle = '';
  modalIndex = 0;
  modalProjectId: number | null = null;
  modalImages: string[] = [];

  // ✅ Solo datos técnicos (las imágenes y tecnologías)
  projects = [
    {
      id: 0,
      technologies: ['Angular', 'TypeScript', 'Prisma ORM', 'MySQL', 'Node.js'],
      github: null,
      demo: null,
      images: [
        'assets/images/projects/taller/taller-1.png',
        'assets/images/projects/taller/taller-2.png',
        'assets/images/projects/taller/taller-3.png',
      ],
    },
    {
      id: 1,
      technologies: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Bootstrap'],
      github: null,
      demo: null,
      images: [
        'assets/images/projects/Roma/pastas-1.png',
        'assets/images/projects/Roma/pastas-2.png',
        'assets/images/projects/Roma/pastas-3.png',
      ],
    },
  ];

  // ✅ Método de traducción
  t(key: string): string {
    return this.languageService.translate(key);
  }

  // ✅ Método para traducir textos de proyectos
  getProjectTitle(projectId: number): string {
    return this.t(`projects.${projectId}.title`);
  }

  getProjectDescription(projectId: number): string {
    return this.t(`projects.${projectId}.description`);
  }

  getProjectDate(projectId: number): string {
    return this.t(`projects.${projectId}.date`);
  }

  getProjectType(): string {
    return this.t('projects.type.fullstack');
  }

  getProjectStatus(): string {
    return this.t('projects.status.completed');
  }

  prevImage(projectId: number, event: Event) {
    event.stopPropagation();
    const current = this.getCurrentIndex(projectId);
    const project = this.projects.find((p) => p.id === projectId);
    if (project) {
      this.currentImageIndex[projectId] =
        (current - 1 + project.images.length) % project.images.length;
    }
  }

  nextImage(projectId: number, event: Event) {
    event.stopPropagation();
    const current = this.getCurrentIndex(projectId);
    const project = this.projects.find((p) => p.id === projectId);
    if (project) {
      this.currentImageIndex[projectId] = (current + 1) % project.images.length;
    }
  }

  getCurrentIndex(projectId: number): number {
    if (this.currentImageIndex[projectId] === undefined) {
      this.currentImageIndex[projectId] = 0;
    }
    return this.currentImageIndex[projectId];
  }

  getCurrentImage(project: any): string {
    const index = this.getCurrentIndex(project.id);
    return project.images[index] || project.images[0];
  }

  hasMultipleImages(project: any): boolean {
    return project.images && project.images.length > 1;
  }

  openModal(projectId: number, imageIndex: number, event: Event) {
    event.stopPropagation();
    const project = this.projects.find((p) => p.id === projectId);
    if (project) {
      this.modalOpen = true;
      this.modalProjectId = projectId;
      // ✅ Traducir el título del modal
      this.modalTitle = this.getProjectTitle(projectId);
      this.modalImages = project.images;
      this.modalIndex = imageIndex;
      this.modalImage = project.images[imageIndex];
      document.body.style.overflow = 'hidden';
      // Enfocar el diálogo para que Escape y la navegación por tab funcionen
      queueMicrotask(() => this.modalPanel?.nativeElement.focus());
    }
  }

  closeModal() {
    this.modalOpen = false;
    this.modalProjectId = null;
    document.body.style.overflow = 'auto';
  }

  /** Escape cierra el lightbox esté o no enfocado el panel (listener global). */
  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent) {
    if (!this.modalOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeModal();
    } else if (event.key === 'ArrowRight') {
      this.modalNext(event);
    } else if (event.key === 'ArrowLeft') {
      this.modalPrev(event);
    }
  }

  modalPrev(event: Event) {
    event.stopPropagation();
    if (this.modalImages.length > 0) {
      this.modalIndex = (this.modalIndex - 1 + this.modalImages.length) % this.modalImages.length;
      this.modalImage = this.modalImages[this.modalIndex];
    }
  }

  modalNext(event: Event) {
    event.stopPropagation();
    if (this.modalImages.length > 0) {
      this.modalIndex = (this.modalIndex + 1) % this.modalImages.length;
      this.modalImage = this.modalImages[this.modalIndex];
    }
  }
}