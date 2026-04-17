import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LoginDto } from '../../domain/IUserInterface';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  @Input()
  data!: LoginDto;

  @Output()
  onChange: EventEmitter<LoginDto> = new EventEmitter();

  change(event: string){
    this.data.username = event;
    this.onChange.emit(this.data);
  }

  public connct = (userId: string) => {
    const token = sessionStorage.getItem('token');
    if(!token) return
  }
}
