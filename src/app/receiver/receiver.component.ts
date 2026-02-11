import { Component, OnInit } from '@angular/core';
import { NewserviceService } from '../services/newservice.service';

@Component({
  selector: 'app-receiver',
  templateUrl: './receiver.component.html',
  styleUrls: ['./receiver.component.css']
})
export class ReceiverComponent implements OnInit {
  message = ""

  constructor(private dataservice: NewserviceService) { }

  ngOnInit(): void {
    this.dataservice.currentmessage
      .subscribe(msg => {
        this.message = msg;
      })
  }
}
