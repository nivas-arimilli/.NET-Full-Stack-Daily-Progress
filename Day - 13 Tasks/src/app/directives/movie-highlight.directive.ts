import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({selector:'[appMovieHighlight]',standalone:true})
export class MovieHighlightDirective {
  private originalBackground = '';
  constructor(private element: ElementRef<HTMLElement>, private renderer: Renderer2) {
    this.originalBackground = getComputedStyle(this.element.nativeElement).backgroundColor;
  }
  @HostListener('mouseenter') onEnter(): void { this.renderer.setStyle(this.element.nativeElement,'backgroundColor','#fff8e8'); }
  @HostListener('mouseleave') onLeave(): void { this.renderer.setStyle(this.element.nativeElement,'backgroundColor',this.originalBackground || '#ffffff'); }
}
