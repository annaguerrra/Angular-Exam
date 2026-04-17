import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Output()
  onClick : EventEmitter<void> = new EventEmitter<void>;

  @Input()
  Title!: string;

  clicked() {
    this.onClick.emit();
  }
}
