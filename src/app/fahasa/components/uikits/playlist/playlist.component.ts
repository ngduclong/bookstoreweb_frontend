import { Component, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { LanguageService } from '@services/commons/language.service';

import { InputFType, LanguageType } from '@models/enum';

import { DialogService, DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { TableModule } from 'primeng/table'
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { InputSwitchModule } from 'primeng/inputswitch';
import { FormsModule } from '@angular/forms';

import { PlaylistModel as model } from '@models/playlist';

@Component({
    providers: [DialogService],
    standalone: true,
    imports: [TableModule, ButtonModule, TagModule, TooltipModule, InputSwitchModule, FormsModule],
    templateUrl: './playlist.component.html',
})
export class PlayListComponent implements OnInit {

    modelStr = "Video";
    modelType = LanguageType.video;

    inputItems: any = {};

    dataList: model[] = [];

    emptymessage: string = '';
    noResultsFound: string = '';

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
        public ref: DynamicDialogRef,
        private config: DynamicDialogConfig,
    ) { }

    ngOnInit() {
        this.init();
    }

    async init() {
        await this.initComponent();
        this.dataList = this.config.data.dataList;
    }

    async initComponent() {

        this.inputItems = {
            "name": {
                id: 'name' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Name`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} name`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.text,
                visable: true,
            },
            "url": {
                id: 'url' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Url`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} url`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.URL_MAX_LENGTH,
                type: InputFType.text,
                visable: true,
            },
            "priority": {
                id: 'priority' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Priority`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} priority`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_NUMBER_LENGTH,
                type: InputFType.number,
                visable: true,
            },
            "scale": {
                id: 'scale' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Scale`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} scale`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: store.MAX_SCALE_DEFAULT,
                min: store.MIN_SCALE,
                max: store.MAX_SCALE,
                maxlength: store.MAX_SCALE_LENGTH,
                type: InputFType.percent,
                visable: true,
            },
            "isConvert": {
                id: 'isConvert' as keyof model,
                label: await this.languageService.translate("isConvert"),
                required: false,
                error: '',
                value: undefined,
                defaultValue: true,
                type: InputFType.boolean,
                visable: false,
            }
        };

        // this.btnDialogConfirm.label = await this.languageService.translate('Ok');

        this.emptymessage = await this.languageService.translate('No data available');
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