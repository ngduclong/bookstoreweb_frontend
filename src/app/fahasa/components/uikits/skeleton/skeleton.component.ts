import { Component } from '@angular/core';
import { LayoutService } from "@commons/GlobalService";

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
})

export class SkeletonComponent {
  constructor(
    public layoutService: LayoutService,
  ) { }
}