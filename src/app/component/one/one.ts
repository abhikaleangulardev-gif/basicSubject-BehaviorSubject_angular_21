import { Component, OnDestroy, OnInit } from '@angular/core';
import { Shared } from '../../service/shared';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-one',
  standalone: false,
  templateUrl: './one.html',
  styleUrl: './one.css',
})
export class One implements OnInit,OnDestroy {

  unSubscription!:Subscription;
  constructor(private sharedservice: Shared) { }

  myDisplayResult: any;

  ngOnInit(): void {
    this.unSubscription = this.sharedservice.getValue().subscribe((_resp:any)=>{
      console.log(_resp);
      this.myDisplayResult = _resp;
    })
   }

  onClick() {
    this.sharedservice.startInterval();
  }

  ngOnDestroy(): void {
    this.unSubscription.unsubscribe();
  }

}
