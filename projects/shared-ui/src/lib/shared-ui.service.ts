import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedUiService {

  commonData : any = {
    language : 'Angular'
  }
  constructor() { }
}
