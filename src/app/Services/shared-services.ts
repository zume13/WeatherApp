import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedServices {

  private inputValue = new BehaviorSubject<string>('');
  inputValue$ = this.inputValue.asObservable();

  setValue(value: string): void {
    this.inputValue.next(value);
  }

}
