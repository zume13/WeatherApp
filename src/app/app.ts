
import { Component, OnInit, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { NgClass } from "../../node_modules/@angular/common";
import { Forecast } from './Components/forecast/forecast';
import { CrudService } from './Services/crud-service';
import { SharedServices } from './Services/shared-services';
import { History } from './Components/history/history';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NgClass, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected title = 'WeatherApp';

  constructor(private router : Router, private service : CrudService, private shared : SharedServices){}

    isMenuOpen : boolean = false;
    menuOpen = 'max-h-40 opacity-100';
    menuClosed = 'max-h-0 opacity-0';
    route : boolean = false;

    toggleMenu(){

      this.isMenuOpen = !this.isMenuOpen

    }

    ngOnInit(): any {
      this.router.events.subscribe( event => {
        if(event instanceof NavigationEnd){
          this.route = event.urlAfterRedirects.includes("/forecast");
        }
      });
    } 

    getForecast(){
      this.service.requestFetch();
    }

    updateValue(event : any){

      this.shared.setValue(event.target.value);

    }

}
