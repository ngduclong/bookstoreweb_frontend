import { Component } from '@angular/core';
import { LanguageService } from '@services/commons/language.service';
import { LayoutService } from "@commons/GlobalService";

@Component({
    selector: 'app-footer',
    templateUrl: './app.footer.component.html'
})
export class AppFooterComponent {

    NotiTitleText = "";
    NotiContentText: string[] = [];
    noteTitleText = "";
    noteLabelText = "";
    noteContentText = "";

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
    ) {
        this.initComponent();
    }

    async initComponent() {
    }
}
