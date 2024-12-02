import { Component, OnInit } from '@angular/core';
import { LayoutService, MessageDefault } from '@commons/GlobalService';
import { LanguageService } from '@services/commons/language.service';
import { environment } from '@env/environment';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent {

    constructor(
        private layoutService: LayoutService,
        private languageService: LanguageService,
    ) {
        // this.layoutService.getIpAddress();

        this.languageService.getLanguageFromStore();

        let flap_path = (this.languageService.language == 'VN') ? "vn" : 'en';

        if (environment.isFabico) {
            this.layoutService.logoUrl = environment.baseHref + 'assets/layout/images/fabico/logo.png';
        } else {
            this.layoutService.logoUrl = environment.baseHref + 'assets/layout/images/fahasa/logo-' + flap_path + '.svg';
        }

        let linkElement = document.createElement('link');
        linkElement.rel = 'icon';
        linkElement.type = 'image/x-icon';
        linkElement.href = this.layoutService.faviconUrl;
        document.head.appendChild(linkElement);

        document.documentElement.style.fontSize = '14px';
    }
}
