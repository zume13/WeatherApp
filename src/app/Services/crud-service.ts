import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iforecasts } from '../Interfaces/Iforecasts';
import { Observable, Subject } from 'rxjs';
import { SharedServices } from './shared-services';
import { Ihistory } from '../Interfaces/Ihistory';
import { response } from 'express';
import test from 'node:test';
import { text } from 'stream/consumers';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  
  private forecast_url = "http://localhost:5111/Weather/Forecast";
  private history_url = "http://localhost:5111/Weather/History";
  private delete_url = "http://localhost:5111/Weather/Delete";

  constructor(private http : HttpClient, private shared : SharedServices){

    this.shared.inputValue$.subscribe( city => {

      if(city){
        this.searchValue = city;
      }

    });

  }

  private trigger = new Subject<void>();
  trigger$ =   this.trigger.asObservable();
  private searchValue : string = '';

  requestFetch(){

    this.trigger.next();

  }
  
  getData() : Observable<Iforecasts>{
    return this.http.get<Iforecasts>(`${this.forecast_url}?city=${this.searchValue}`);
  }

  getHistory() : Observable<Ihistory>{
    return this.http.get<Ihistory>(this.history_url);
  }

  deleteHistory(city : string) : Observable<any>{
    return this.http.delete(this.delete_url, { params : { city }, responseType : 'text' });
  }

}
