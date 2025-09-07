
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from "../../node_modules/@angular/common";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NgClass, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected title = 'WeatherApp';

    isMenuOpen : boolean = false;
    menuOpen = 'max-h-40 opacity-100';
    menuClosed = 'max-h-0 opacity-0';

    toggleMenu(){

      this.isMenuOpen = !this.isMenuOpen

    }

}
