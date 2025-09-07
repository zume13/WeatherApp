import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iforecasts } from '../Interfaces/Iforecasts';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  private base_url = "http://localhost:5111/Weather/Forecast?city=Mexico";

  constructor(private http : HttpClient){}
  
  getData() : Observable<Iforecasts>{
    return this.http.get<Iforecasts>(this.base_url);
  }
}
