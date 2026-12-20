import { Directive, Input, OnChanges, ElementRef, Renderer2 } from '@angular/core';

@Directive({selector:'[appTrendingMovie]',standalone:true})
export class TrendingMovieDirective implements OnChanges {
  @Input('appTrendingMovie') rating = 0;
  constructor(private element: ElementRef<HTMLElement>, private renderer: Renderer2) {}
  ngOnChanges(): void {
    if (this.rating >= 8.5) {
      this.renderer.addClass(this.element.nativeElement,'trending-card');
      this.renderer.setAttribute(this.element.nativeElement,'title','Trending movie');
    } else {
      this.renderer.removeClass(this.element.nativeElement,'trending-card');
      this.renderer.removeAttribute(this.element.nativeElement,'title');
    }
  }
}
