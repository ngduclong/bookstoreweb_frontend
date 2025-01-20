import { Component, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';

import { InputFType } from '@models/enum';
import { InputModel, ButtonModel } from '@models/component'; import { NgModule } from '@angular/core';

import { AuthService as Service } from '@services/admins/auth.service';
import { PasswordModel as model } from '@models/admins/password';
import { severityButtonType } from '@models/enum';

import { DialogService, DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';

@Component({
    providers: [DialogService],
    standalone: true,
    imports: [ButtonModule, PasswordModule, InputTextModule, CommonModule, FormsModule, PanelModule],
    templateUrl: './password.component.html',
})
export class PasswordComponent implements OnInit {

    item: model = {};

    inputItems: any = {};
    inputItemsArray: InputModel[] = [];

    emptymessage: string = '';
    noResultsFound: string = '';

    btnSave: ButtonModel = {};
    btnCancel: ButtonModel = {};

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
        public ref: DynamicDialogRef,
        public utilService: UtilService,
        private service: Service,
    ) { }

    ngOnInit() {
        this.init();
    }

    async init() {
        await this.initComponent();
    }

    async initComponent() {

        this.inputItems = {
            "newPassword": {
                id: 'newPassword' as keyof model,
                label: await this.languageService.translate(`New Password`),
                placeholder: await this.languageService.translate(`Press new password`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.URL_MAX_LENGTH,
                type: InputFType.password,
                visable: true,
            },
            "confirmPassword": {
                id: 'confirmPassword' as keyof model,
                label: await this.languageService.translate(`Confirm Password`),
                placeholder: await this.languageService.translate(`Press confirm password`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.URL_MAX_LENGTH,
                type: InputFType.password,
                visable: true,
            },
        };
        this.utilService.addPropertiesInput(this.inputItems);
        this.inputItemsArray = this.utilService.parseColumnArray(this.inputItems);

        this.btnSave = {
            label: await this.languageService.translate('Save'),
            severity: severityButtonType.Primary.toString()
        };

        this.btnCancel = {
            label: await this.languageService.translate('Cancel'),
            severity: severityButtonType.Primary.toString()
        };

        this.emptymessage = await this.languageService.translate('No data available');
    }

    async onChange(input: InputModel) {
        input.previousValue = input.value;
    }

    async isInvalid(isHaveErrorMsg = true): Promise<boolean> {
        let rs = true;

        if (!await this.utilService.validateInput(this.inputItems['newPassword'], isHaveErrorMsg)) {
            rs = false;
        }

        if (!await this.utilService.validateInput(this.inputItems['confirmPassword'], isHaveErrorMsg)) {
            rs = false;
        }

        if (rs) {
            if (this.inputItems['newPassword'].value != this.inputItems['confirmPassword'].value) {
                this.inputItems['confirmPassword'].error = await this.languageService.translate("Password confirm is not match");
                rs = false;
            }
        }

        return rs;
    }


    async save() {

        if (!await this.isInvalid()) {
            return;
        }

        this.inputItemsArray.forEach((data) => {
            this.item[data.id as keyof model] = data.value as any;
        });

        let rs = await this.service.changePassword(this.item) || store.EMPTY;
        if (typeof rs == 'string' && rs) {
            this.layoutService.showErrorMessage(rs);
            return;
        }

        this.layoutService.showMessegeUpdated();
        this.close();
    }

    async close() {
        this.ref.close();
    }

    // selectProduct(product: Product) {
    //     this.ref.close(product);
    // }

    // showInfo() {
    //     this.dialogService.open(InfoDemo, {
    //         header: 'Information',
    //         modal: true,
    //         dismissableMask: true,
    //         data: {
    //             totalProducts: this.products ? this.products.length : 0
    //         }
    //     });
    // }
}