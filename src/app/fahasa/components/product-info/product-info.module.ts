import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductInfoComponent } from './product-info.component';

import { ImageModule } from 'primeng/image';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        ImageModule,
        DialogModule,
        ButtonModule,
        FormsModule,
        KnobModule,
        RouterModule.forChild([{ path: '', component: ProductInfoComponent }]),
    ],
    declarations: [ProductInfoComponent,]
})
export class ProductInfoModule { }
