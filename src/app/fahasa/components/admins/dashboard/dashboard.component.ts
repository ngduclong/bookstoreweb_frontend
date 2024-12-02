import { Component, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { Router } from '@angular/router';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';
// import { CacheService } from '@commons/CacheService';
import { InputModel, ButtonModel, DialogModel } from '@models/component';
// import { InputFType } from '@models/enum';

/**
 * @author lamhung
 *
 */
@Component({
    templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {

    modelStr = "Dashboard";
    titleText = '';

    btnSearch: ButtonModel = {};
    contentLoaded: boolean = false;

    constructor(
        public layoutService: LayoutService,
        private router: Router,
        public languageService: LanguageService,
        public utilService: UtilService,
        // public cacheService: CacheService,
    ) { }

    ngOnInit(): void {
        if (this.layoutService.profile?.homePage) {
            this.router.navigate([this.layoutService.profile.homePage]);
        }
        // this.init();
    }

    // ------------------ init -------------------------

    async init() {
        await this.initComponent();
        this.reloadCache();
        this.contentLoaded = true;
    }

    async initComponent() {

        // this.dialog.title = await this.languageService.translate('Notification!');
        // this.btnDialogConfirm.label = await this.languageService.translate('Ok');

        // this.titleText = await this.languageService.translate('Search E-Invoice');
        this.isInvalid(false);
    }
    // ---------------------------------------------------------

    // ------------------ Event Method -------------------------

    // ---------------------------------------------------------

    // ------------------ Common -------------------------
    reloadCache() {
        // this.cacheService.getModel(this.txtBillNumber);
        // this.cacheService.getModel(this.txtBillAmount);
    }

    clearCache() {
        // this.cacheService.removeSession(this.txtBillNumber.id ?? '');
        // this.cacheService.removeSession(this.txtBillAmount.id ?? '');
    }

    async isInvalid(isHaveErrorMsg = true): Promise<boolean> {
        let rs = true;
        // if (!await this.utilService.validateInput(this.txtBillNumber, isHaveErrorMsg)) {
        //     rs = false;
        // }

        // this.txtBillAmount.value = this.txtBillAmount.number?.toString();
        // if (!await this.utilService.validateInput(this.txtBillAmount, isHaveErrorMsg)) {
        //     rs = false;
        // }

        this.btnSearch.disabled = !rs;
        return rs;
    }
    // ---------------------------------------------------------
}
