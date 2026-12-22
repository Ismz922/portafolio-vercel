import { AfterViewInit, Directive, ElementRef, Input, inject } from '@angular/core';

/**
 * Muestra el elemento con una animación de entrada cuando entra en el viewport.
 *
 * Se aplica de dos formas (ambas válidas, pueden combinarse):
 *   - por clase:   <div class="reveal">…</div>
 *   - por atributo: <div class="reveal" [appReveal]="120">…</div>   ← retardo en ms
 *
 * El selector incluye `.reveal` a propósito: si un elemento tiene la clase de
 * animación pero se olvida de declarar `appReveal`, la directiva igual se encarga
 * de mostrarlo (antes de esto el texto se quedaba en opacity: 0 para siempre).
 */
@Directive({
  selector: '.reveal, [appReveal]',
  standalone: true,
})
export class RevealDirective implements AfterViewInit {
  private el = inject(ElementRef<HTMLElement>);

  /** Retardo en milisegundos para crear un efecto escalonado. */
  @Input() appReveal: string | number = 0;

  ngAfterViewInit(): void {
    const node: HTMLElement = this.el.nativeElement;
    const delay = Number(this.appReveal) || 0;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    if (delay > 0) {
      node.style.transitionDelay = `${delay}ms`;
    }

    const show = () => {
      node.classList.add('is-visible');
      node.style.transitionDelay = '';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show();
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );

    observer.observe(node);

    // Red de seguridad: si el observer no dispara para un elemento que ya
    // debería verse (navegador raro, layout cambió, …), mostrarlo igual.
    // Los elementos por debajo del pliegue se quedan ocultos para que la
    // animación siga funcionando al hacer scroll (ahí sí actúa el observer).
    window.setTimeout(() => {
      if (node.classList.contains('is-visible')) {
        return;
      }
      const rect = node.getBoundingClientRect();
      const nearViewport = rect.top < window.innerHeight * 1.2 && rect.bottom > 0;
      if (nearViewport) {
        show();
        observer.disconnect();
      }
    }, 2500);
  }
}
