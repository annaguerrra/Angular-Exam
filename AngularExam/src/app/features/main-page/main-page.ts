import { Component } from '@angular/core';
import { Inputt } from "../../shared/input/input";
import { Header } from "../../shared/header/header";

@Component({
  selector: 'app-main-page',
  imports: [Inputt, Header],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {}
