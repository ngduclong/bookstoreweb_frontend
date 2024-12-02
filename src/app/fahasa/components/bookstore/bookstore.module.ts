import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BookstoreComponent } from './bookstorecomponent';

import { SkeletonModule } from 'primeng/skeleton';
import { ListboxModule } from 'primeng/listbox';

@NgModule({
    imports: [
        CommonModule,
        SkeletonModule,
        ListboxModule,
        RouterModule.forChild([{ path: '', component: BookstoreComponent }]),
    ],
    declarations: [BookstoreComponent,]
})
export class BookstoreModule { }
