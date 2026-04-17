import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { LoginDto } from '../../domain/IUserInterface';
import { Subscription } from 'rxjs';
import { Header } from "../../shared/header/header";
import { AuthApi } from '../../domain/auth-api';
import { Contact } from '../contact/contact';
import { Button } from "../../shared/button/button";
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-contact-page',
  imports: [Header, Button],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.css',
})
export class ContactPage {
  protected open: boolean = false;
  protected title: string = "Add contact";
  protected id: string = '';
  constructor(
    private api : Contact,
    private router: ActivatedRoute

  ){}

  openChat() {
    this.open = true;
  }
  ngOnIni(){
    this.router.paramMap.forEach((param) => {
      this.id = param.get('id') ?? ""
    });

    this.api.connect(this.id)
  }
  
  

}

