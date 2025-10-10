import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MailService {

  private apiUrl = "http://localhost:5111/Weather/Contact";
  
  constructor(private http : HttpClient){}

  sendMessage(data : any) : Observable<any>{

    return this.http.post(this.apiUrl, data);

  }
  
}
