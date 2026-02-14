import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Shared } from '../../service/shared';

@Component({
  selector: 'app-two',
  standalone: false,
  templateUrl: './two.html',
  styleUrl: './two.css',
})
export class Two implements OnInit,OnDestroy{
    unSubscription!:Subscription;
    constructor(private sharedservice:Shared){}

    ngOnInit(): void {
      this.unSubscription = this.sharedservice.myBehaviorSubjectValue().subscribe(_res => console.log(_res));
    }

    onClick(){
      this.sharedservice.myStartInterval();
    }

    ngOnDestroy(): void {
      this.unSubscription.unsubscribe();
    }
}
