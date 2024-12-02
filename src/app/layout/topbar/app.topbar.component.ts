import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';
import { LayoutService } from "@commons/GlobalService";
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs';
import { AuthService } from '@services/admins/auth.service';
import { LanguageService } from '@services/commons/language.service';
import { ButtonModel } from '@models/component';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent {
    topTitle = '';
    topTitleDefault = 'BookstoreWeb';
    marginTopHide: string = '0px';

    btnLogout!: ButtonModel;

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
    }

    async logout() {
        let msg = await this.authService.logout();
        if (!msg) {
            this.router.navigate(['login']);
        }
    }

    async setTopTitle(data: string) {
        this.topTitle = await this.languageService.translate(data ?? this.topTitleDefault);
    }
}
