import { Pipe, PipeTransform } from '@angular/core';

@Pipe({name:'discountLabel',standalone:true})
export class DiscountLabelPipe implements PipeTransform {
  transform(discount: number): string { return discount > 0 ? `${Math.round(discount * 100)}% OFF` : 'No offer'; }
}
