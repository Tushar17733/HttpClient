import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { combineLatest, concatMap, debounce, debounceTime, delay, filter, forkJoin, from, interval, map, mergeMap, NEVER, Observable, startWith, switchMap, tap, zip, iif, Subject } from 'rxjs';
import { of } from 'rxjs';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  ngOnInit(): void {

    const sub = new Subject<number>()

    sub.subscribe(v => console.log("A:", v))
    sub.subscribe(v => console.log("B:", v))

    sub.next(1)
    sub.next(2)

    sub.subscribe(v => console.log("C:", v))
    sub.next(3)
  }

}


