import { Component } from '@angular/core';
import { Inputt } from "../../shared/input/input"
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthApi } from '../../domain/auth-api';
import { Router } from '@angular/router';
import { LoginDto } from '../../domain/IUserInterface';
import { Button } from "../../shared/button/button";

@Component({
  selector: 'app-login-page',
  imports: [Inputt, ReactiveFormsModule, Button],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  protected isSubs: boolean = false;
  protected title: string = "Login";

  constructor(
    private api: AuthApi,
    private router: Router
  ){}

  loginForm : FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.email],),
    password: new FormControl('', [Validators.required])
  })

  get Username() {
    return this.loginForm.get('username');
  }

  get Password() {
    return this.loginForm.get('password');
  }

  login = () => {
    if(!this.loginForm.valid) {
      alert("Please, fill up all the fields!");
      return
    }

    const data : LoginDto = {
      username: this.Username?.value,
      password: this.Password?.value
    }

    this.api.login(data).subscribe(
      res => {
        console.log(res)
        sessionStorage.setItem("token", res);
        this.router.navigate(['']);
      }
    );
  }
}
