import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, interval, map, Subject, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Shared {

  // 1.subject

  mySubject$: Subject<any> = new Subject();

  startInterval(){
    interval(2000).pipe(take(11)).subscribe((value:any)=> {
      this.mySubject$.next(value);
    })
  }

  getValue(){
    return this.mySubject$.asObservable();
  }


  // 2.BehaviorSubject

  myBehaviorSubject$:BehaviorSubject<any> = new BehaviorSubject('Initial Counting.....');


  myStartInterval(){
    interval(1000).subscribe((_resp:any)=>{
      this.myBehaviorSubject$.next(_resp);
    });
  }

  myBehaviorSubjectValue(){
    return this.myBehaviorSubject$.asObservable();
  }
}
