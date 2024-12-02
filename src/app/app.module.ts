import { NgModule } from '@angular/core';
import { PathLocationStrategy, LocationStrategy } from '@angular/common';
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { AppRoutingModule } from './app-routing.module';
import { AppLayoutModule } from './layout/app.layout.module';

import { AppComponent } from './app.component';
import { LoadingComponent } from '@components/uikits/loading/loading.component';

import { CommonModule, APP_BASE_HREF } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';

import { ProductService } from '@services/product.service';
import { BookstoreService } from '@services/bookstore.service';
import { HttpService } from "@commons/HttpService";
import { LogService } from "@commons/LogService";
import { UtilService } from "@commons/UtilService";
import { CacheService } from "@commons/CacheService";
import { CustomInterceptor } from "@commons/CustomInterceptor";
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { environment } from '@env/environment';

@NgModule({
    declarations: [
        AppComponent,
        LoadingComponent,
    ],
    imports: [
        AppRoutingModule,
        AppLayoutModule,
        BrowserAnimationsModule,
        CommonModule,
        ToastModule,
        ProgressSpinnerModule,
        // ButtonModule,
        // ToastModule,
        // InputTextModule,
        // RippleModule,
        // DropdownModule,
        // FormsModule,
        // KnobModule,
        // InputNumberModule,
        // InputGroupModule,
        // InputGroupAddonModule,
        // NgxLoadingModule.forRoot({}),
    ],
    providers: [
        { provide: LocationStrategy, useClass: PathLocationStrategy },
        { provide: APP_BASE_HREF, useValue: environment.baseHref },
        ProductService, BookstoreService, HttpService, LogService, UtilService, CacheService, ConfirmationService, MessageService, DialogService,
        {
            provide: HTTP_INTERCEPTORS,
            useClass: CustomInterceptor,
            multi: true,
        },
    ],
    bootstrap: [AppComponent],
})
export class AppModule { }
