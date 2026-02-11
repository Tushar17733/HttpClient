import { Component } from '@angular/core';
import { NewserviceService } from '../services/newservice.service';

@Component({
  selector: 'app-sender',
  templateUrl: './sender.component.html',
  styleUrls: ['./sender.component.css']
})
export class SenderComponent {

  constructor(private dataservice :NewserviceService){}

  sendMessage(){
    this.dataservice.changeMessage("Hello from tushar")
  }
}
