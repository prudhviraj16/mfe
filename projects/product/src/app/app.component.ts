import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedUiService } from 'shared-ui';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'product';
  sharedSrv = inject(SharedUiService)

  constructor(){
  }
  
  setLanguage(){
    this.sharedSrv.commonData.language = 'Angular 20'

  }
}
