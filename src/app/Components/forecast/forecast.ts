import { Component, OnDestroy, OnInit } from '@angular/core';
import { CrudService } from '../../Services/crud-service';
import { CountryPipe } from '../../Pipes/country-pipe';
import { IFiveDayForecast, IWeatherInfos } from '../../Interfaces/Iforecasts';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { History } from '../history/history';

@Component({
  selector: 'app-forecast',
  imports: [CountryPipe, CommonModule, History],
  standalone : true,
  templateUrl: './forecast.html',
  styleUrl: './forecast.css'
})
export class Forecast implements OnInit, OnDestroy{

  constructor(private service : CrudService){}

  currentForecast: IWeatherInfos = {
    city: "Manila", 
    date: new Date(Date.now()).toISOString(), 
    country: "Philippines", 
    description: "Partly Sunny", icon: "01d", 
    visibility: 21, 
    temp: 21, 
    feels: 29, 
    humidity: 40, 
    speed: 1
  }

  fiveDayForecast: IFiveDayForecast[] = 
  [
    { city: "MNL", date: new Date(Date.now() + 1 * 86400000).toISOString(), country: "Philippines", description: "Sunny", icon: "01d", visibility: 21, temp: 29, feels: 29, humidity: 40, speed: 1},
    { city: "MNL", date: new Date(Date.now() + 2 * 86400000).toISOString(), country: "Philippines", description: "Partly Sunny", icon: "02d", visibility: 21, temp: 28, feels: 29, humidity: 38, speed: 3},
    { city: "MNL", date: new Date(Date.now() + 3 * 86400000).toISOString(), country: "Philippines", description: "Cloudy", icon: "03d", visibility: 21, temp: 26, feels: 29, humidity: 39, speed: 2},
    { city: "MNL", date: new Date(Date.now() + 4 * 86400000).toISOString(), country: "Philippines", description: "Rainy", icon: "04d", visibility: 21, temp: 26, feels: 29, humidity: 35, speed: 5},
    { city: "MNL", date: new Date(Date.now() + 5 * 86400000).toISOString(), country: "Philippines", description: "Cloudy", icon: "03d", visibility: 21, temp: 27, feels: 29, humidity: 45, speed: 1}
  ]

  icon : any = "https://openweathermap.org/img/wn/02d@2x.png"
  dataFetched: boolean = false;
  private sub! : Subscription;

  ngOnInit(){
    this.sub = this.service.trigger$.subscribe(() => { this.getForecast(); })
  }

  getForecast(){
      this.service.getData().subscribe({
        next: (data) => {
          this.currentForecast = data.weatherInfos;
          this.fiveDayForecast = data.fiveDayForecasts;
          this.icon = `https://openweathermap.org/img/wn/${data.weatherInfos.icon}@2x.png`;
          this.dataFetched = !this.dataFetched;
        }, 
        error: (error : any) => console.log("Data Failure: ", error),
      });
      
    }

    ngOnDestroy(): void {
      this.sub.unsubscribe();
    }
}
