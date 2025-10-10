import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Forecast, Ihistory } from '../../Interfaces/Ihistory';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CountryPipe } from '../../Pipes/country-pipe';
import { CrudService } from '../../Services/crud-service';
import { SharedServices } from '../../Services/shared-services';

@Component({
  selector: 'app-history',
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrl: './history.css',
  
})
export class History implements OnInit{

  constructor(private http : HttpClient, private crud : CrudService){}

  isOpen : boolean = false;
  history : Forecast[] = [];

  getData() : void{

    this.crud.getHistory().subscribe(data => 
      this.history = data,
    );

  }

  ngOnInit(): void {
    this.getData();
  }

  arrowClicked(){

    this.isOpen = !this.isOpen;

  }

  deleteHistory(value : string){

    console.log(value);
    this.crud.deleteHistory(value).subscribe({
    next: (res) => {
      console.log(res);
      this.getData(); 
    },
    error: (err) => {
      console.error('Delete failed:', err);
    }
  });

  }

}
