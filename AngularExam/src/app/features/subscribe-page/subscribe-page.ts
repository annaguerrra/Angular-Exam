import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthApi } from '../../domain/auth-api';
import { Router } from '@angular/router';
import { SubsDto } from '../../domain/IUserInterface';
import { Button } from '../../shared/button/button';

@Component({
  selector: 'app-subscribe-page',
  imports: [ReactiveFormsModule, Button],
  templateUrl: './subscribe-page.html',
  styleUrl: './subscribe-page.css',
})
export class SubscribePage {
  protected title: string = "Subscribe";

  constructor(
    private api: AuthApi,
    private router: Router
  ){}

  subsForm : FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.email],),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.maxLength(11)]),
    birthday: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)])
  })

  get Username() {
    return this.subsForm.get('username');
  }

  get Email() {
    return this.subsForm.get('email');
  }

  get Phone() {
    return this.subsForm.get('phone');
  }

  get Birthday() {
    return this.subsForm.get('birthday');
  }

  get Password() {
    return this.subsForm.get('password');
  }

  subs = () => {
    if(!this.subsForm.valid) {
      alert("Please, fill up all the fields!");
      return
    }

    const data : SubsDto = {
      username: this.Username?.value,
      email: this.Email?.value,
      phone: this.Phone?.value,
      birthday: this.Birthday?.value,
      password: this.Password?.value
    }

    this.api.subscribe(data).subscribe(
      res => {
        console.log(res)
        sessionStorage.setItem("token", res);
        this.router.navigate(['']);
      }
    );
  }
}
