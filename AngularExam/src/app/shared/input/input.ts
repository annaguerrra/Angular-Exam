import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [FormsModule],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class Inputt {
  @Input()
  value?: string;

  @Output()
  OnChange: EventEmitter<string> = new EventEmitter();

  @Output()
  placeholder?: string;

  onPlaceholder = (value: any) => {
    this.placeholder = value.target.value;
  }

  change(event: string){
    this.OnChange.emit(this.value);
  }
}
