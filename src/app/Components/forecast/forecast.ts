import { Component, OnInit } from '@angular/core';
import { CrudService } from '../../Services/crud-service';
import { HttpClient } from '@angular/common/http';
import { CountryPipe } from '../../Pipes/country-pipe';
import { IFiveDayForecast, IWeatherInfos } from '../../Interfaces/Iforecasts';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forecast',
  imports: [CountryPipe, CommonModule],
  standalone : true,
  templateUrl: './forecast.html',
  styleUrl: './forecast.css'
})
export class Forecast implements OnInit{

  constructor(private service : CrudService){}

  currentForecast!: IWeatherInfos;
  fiveDayForecast!: IFiveDayForecast[];
  icon : any;

  getForecast(){
      this.service.getData().subscribe({
        next: (data) => {this.currentForecast = data.weatherInfos, 
        this.fiveDayForecast = data.fiveDayForecasts,
        this.icon = `https://openweathermap.org/img/wn/${data.weatherInfos.icon}@2x.png`},
        error: (error : any) => console.log("Data Failure: ", error),
      });
    }

  ngOnInit() : void{
    this.getForecast();
  }
}
