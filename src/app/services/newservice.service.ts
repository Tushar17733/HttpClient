import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewserviceService {

  private messageSource = new BehaviorSubject<string>("")

  currentmessage= this.messageSource.asObservable()

  changeMessage(message:string){
    this.messageSource.next(message);
  }
}
