import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';
import { LayoutService } from "@commons/GlobalService";
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs';
import { AuthService } from '@services/admins/auth.service';
import { LanguageService } from '@services/commons/language.service';
import { ButtonModel } from '@models/component';
import { PasswordComponent } from '@components/uikits/password/password.component';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent {
    topTitle = '';
    topTitleDefault = 'BookstoreWeb';
    marginTopHide: string = '0px';

    btnLogout!: ButtonModel;
    btnChangePassword!: ButtonModel;
    ref: DynamicDialogRef | undefined;

    @ViewChild('menubutton') menuButton!: ElementRef;

    @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;

    @ViewChild('topbarmenu') menu!: ElementRef;

    @HostListener('window:scroll', ['$event'])
    onScroll(event: Event) {
        if (this.layoutService.isMobile()) {
            this.marginTopHide = `-${Math.min(0, Math.max(0, window.scrollY))}px`;
        } else {
            this.marginTopHide = '0px';
        }
    }

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
        public dialogService: DialogService,
        private router: Router,
        private route: ActivatedRoute,
        private authService: AuthService,
    ) {
        this.router.events.pipe(
            filter((event) => event instanceof NavigationEnd),
            map(() => this.route),
            map((route) => {
                while (route.firstChild) route = route.firstChild;
                return route;
            }),
            filter((route) => route.outlet === 'primary'),
            mergeMap((route) => route.data))
            .subscribe(
                (event) => this.setTopTitle(event['top_title'])
            );

        this.initComponent();
    }


    async initComponent() {
        this.btnLogout = {
            label: await this.languageService.translate('Logout'),
        };

        this.btnChangePassword = {
            label: await this.languageService.translate('Change Password'),
        };
    }

    async logout() {
        window.location.href = '/api/sso/logout';

        // let msg = await this.authService.logout();
        // if (!msg) {
        //     this.router.navigate(['login']);
        // }
    }

    async setTopTitle(data: string) {
        this.topTitle = await this.languageService.translate(data ?? this.topTitleDefault);
    }

    async showChangePassword() {
        if (this.ref) {
            this.ref?.destroy();
        }

        this.ref = this.dialogService.open(PasswordComponent, {
            header: await this.languageService.translate('Change Password'),
            styleClass: 'fhs-dialog p-fluid',
            contentStyle: { overflow: 'auto' },
            data: {},
            breakpoints: {
                '960px': '90vw',
                '640px': '90vw'
            },
            // templates: {
            //     footer: Footer
            // }
        });

        this.ref.onClose.subscribe((result) => {
            console.log(result);
            this.ref?.destroy();
        });
    }
}
