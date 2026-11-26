import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-item-especial',
  styleUrl: './item-especial.scss',
  templateUrl: './item-especial.html',
})
export class ItemEspecial {
  @Input({ required: true }) cor='';
}
