import { Component } from '@angular/core';
import { LayoutService } from "@commons/GlobalService";

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
})

export class LoadingComponent {
  constructor(
    public layoutService: LayoutService,
  ) { }
}