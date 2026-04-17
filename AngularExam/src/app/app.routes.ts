import { Routes } from '@angular/router';
import { MainPage } from './features/main-page/main-page';
import { LoginPage } from './features/login-page/login-page';
import { SubscribePage } from './features/subscribe-page/subscribe-page';
import { ContactPage } from './features/contact-page/contact-page';

export const routes: Routes = [
    { path: '', component: MainPage},
    { path: 'subs', component: SubscribePage },
    { path: 'login', component: LoginPage},
    { path: 'contact', component: ContactPage }
];
