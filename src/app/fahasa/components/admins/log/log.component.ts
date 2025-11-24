import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { ConfirmationService } from 'primeng/api';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';
import { CacheService } from '@commons/CacheService';
import { InputModel, ButtonModel, DialogModel, PaginationModel, SelectItemModel, AutoCompleteModel, AutoCompleteCompleteEvent, AutoCompleteSelectEvent } from '@models/component';
import { InputFType, LanguageType, severityButtonType } from '@models/enum';

import { LogService as Service } from '@services/admins/log.service';
import { LogModel as model } from '@models/admins/log';

/**
 * @author lamhung
 *
 */
@Component({
    templateUrl: './log.component.html',
})
export class LogComponent implements OnInit {

    modelStr = "Log";
    modelType = LanguageType.log;

    modelBookstoreStr = "Bookstore";

    titleText = '';

    items: model[] = [];
    item!: model;

    selectedItems!: model[] | null;

    inputItems: any = {};
    inputItemsArray: InputModel[] = [];

    tableColumns: InputModel[] = [];
    columns: InputModel[] = [];
    ColumnsSelected?: any[] = [];

    txtSearch: InputModel = { value: '', placeholder: '' };
    btnSearch: ButtonModel = {};
    btnDelete: ButtonModel = {};
    btnSave: ButtonModel = {};
    btnCancel: ButtonModel = {};

    dialog: DialogModel = { display: false, content: '', link: '', link_label: '', link_title: '' };
    btnDialogConfirm: ButtonModel = {};

    isSearching: boolean = false;

    emptymessage: string = '';
    noResultsFound: string = '';

    pagination: PaginationModel = {
        page: 1,
        rows: store.MAX_ROW_DEFAULT,
        pageCount: 0,
        sortBy: 'created',
        order: -1,
    };

    suggestions: AutoCompleteModel[] = [];
    suggestionFilters: AutoCompleteModel[] = [];
    isMobile: boolean = this.layoutService.isMobile();

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
        private cdr: ChangeDetectorRef,
        private confirmationService: ConfirmationService,
        public utilService: UtilService,
        public cacheService: CacheService,
        public service: Service,
    ) { }

    ngOnInit(): void {
        this.init();
    }

    // ------------------ init -------------------------

    async init() {
        this.layoutService.showSkeleton();

        await this.initComponent();
        await this.loadPage();

        this.layoutService.hideSkeleton();
    }

    async initComponent() {

        this.inputItems = {
            "model": {
                id: 'model' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Model`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} model`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.text,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 15rem;',
                tableDisabled: true,
                tableVisable: true,
            },
            "action": {
                id: 'action' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Action`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} action`),
                required: false,
                error: '',
                source: [],
                target: [],
                value: undefined,
                defaultValue: [],
                min: store.MIN,
                max: store.MAX,
                type: InputFType.text,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "modelDetail": {
                id: 'modelDetail' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} ModelDetail`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} modelDetail`),
                required: false,
                error: '',
                source: [],
                target: [],
                value: undefined,
                defaultValue: [],
                min: store.MIN,
                max: store.MAX,
                type: InputFType.text,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "value": {
                id: 'value' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Value`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} value`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH * 3,
                type: InputFType.textarea,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 11rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "created": {
                id: 'created' as keyof model,
                label: await this.languageService.translate("Created"),
                required: false,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.date,
                visable: false,
                severity: 'secondary',
                tableHeaderStyle: 'min-width: 9rem;',
                tableDisabled: false,
                tableVisable: true,
            },
            "createdBy": {
                id: 'createdBy' as keyof model,
                label: await this.languageService.translate("CreatedBy"),
                required: true,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.dropdown,
                visable: false,
                icon: `pi ${this.layoutService.icons['User']}`,
                severity: 'info',
                tableHeaderStyle: 'min-width: 10rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
        };

        this.utilService.addPropertiesInput(this.inputItems);
        this.inputItemsArray = this.utilService.parseColumnArray(this.inputItems);
        this.tableColumns = this.utilService.filterTableColumns(this.inputItemsArray);
        await this.getSelectedColumns();

        this.txtSearch = {
            id: 'txtSearch',
            label: await this.languageService.translate("Search"),
            placeholder: await this.languageService.translate("Press keyword"),
            required: false,
            error: '',
            value: undefined,
            min: store.MIN,
            max: store.MAX,
            maxlength: store.MAX_STRING_LENGTH,
            type: InputFType.text,
        };

        this.btnDelete = {
            label: await this.languageService.translate('Delete'),
            disabled: true,
            severity: severityButtonType.Danger.toString()
        };

        this.btnSearch = {
            label: await this.languageService.translate('Search'),
            disabled: true,
            loading: true,
            severity: severityButtonType.Primary.toString()
        };

        this.btnSave = {
            label: await this.languageService.translate('Save'),
            severity: severityButtonType.Primary.toString()
        };

        this.btnCancel = {
            label: await this.languageService.translate('Cancel'),
            severity: severityButtonType.Primary.toString()
        };

        this.dialog.title = await this.languageService.translateType(this.modelType, `${this.modelStr} Infomation`);
        this.btnDialogConfirm.label = await this.languageService.translate('Ok');

        this.titleText = await this.languageService.translateType(this.modelType, `${this.modelStr} Management`);
        this.emptymessage = await this.languageService.translate('No data available');
        this.noResultsFound = await this.languageService.translate('No results found');
    }
    // ---------------------------------------------------------

    // ------------------ Event Method -------------------------
    async onPageChange(event: any) {
        this.pagination.rows = event.rows;
        this.pagination.page = event.page + 1;

        await this.loadPage();
    }

    async onSortChange(event: any) {
        event.field = this.utilService.parseSortField(event.field);

        if (this.pagination.sortBy != event.field || this.pagination.order != event.order) {
            this.pagination.sortBy = event.field;
            this.pagination.order = event.order;

            await this.loadPage();
        }
    }

    async onChange(input: InputModel) {
        switch (input.id) {
            case 'txtSearch':
                this.btnSearch.disabled = !this.txtSearch.value ? true : false;

                if (this.txtSearch.previousValue && !this.txtSearch.value && this.isSearching) {

                    this.isSearching = !this.isSearching;
                    await this.reLoad();
                }
                break;
        }
        input.previousValue = input.value;
    }

    async onSelectSearch(event: AutoCompleteSelectEvent) {
        if (event.value)
            await this.search();
    }

    async onChangeColumn(event: any) {
        const itemsSelected = this.ColumnsSelected?.map(x => { return x.id; });
        this.cacheService.setObject(`column_${this.modelStr}`, itemsSelected, true);
        this.getColumnsInfo();
    }
    // ---------------------------------------------------------

    // ------------------ Common -------------------------

    async reLoad() {
        this.pagination.page = 1;
        await this.loadPage()
    }

    async loadPage() {
        let searchStr = this.isSearching ? this.txtSearch.value : '';
        this.items = await this.service.getList(this.pagination, searchStr) as any;
        this.selectedItems = null;
    }

    async search() {
        this.isSearching = false;

        if (!await this.utilService.validateInput(this.txtSearch)) {
            return;
        }

        this.isSearching = true;
        await this.reLoad();
    }

    async isInvalid(isHaveErrorMsg = true): Promise<boolean> {
        let rs = true;

        if (!await this.utilService.validateInput(this.inputItems['name'])) {
            rs = false;
        }

        this.inputItems['centers'].value = this.inputItems['centers'].target;
        if (!await this.utilService.validateInput(this.inputItems['centers'])) {
            rs = false;
        }

        this.inputItems['bookstores'].value = this.inputItems['bookstores'].target;
        if (!await this.utilService.validateInput(this.inputItems['bookstores'])) {
            rs = false;
        }

        return rs;
    }

    async new(showDialog = true) {
        this.item = {};
        this.inputItems['centers'].target = [];
        this.inputItems['bookstores'].target = [];

        await this.reset();

        if (showDialog) {
            await this.showDialog();
        }
    }

    async view(item: model) {
        await this.reset(false);

        this.item = { ...item };

        this.inputItemsArray.forEach((data) => {
            data.value = this.item[data.id as keyof model] as any;
        });

        await this.showDialog();

        // this.bookstoreSelected = this.bookstores.find(x => x.id == this.inputItems['bookstore']?.value?.id);
    }

    async delete(item: model) {

        this.confirmationService.confirm({
            message: await this.languageService.translate('Are you sure you want to delete') + ' ' + item.id + '?',
            header: await this.languageService.translate('Delete Confirmation'),
            icon: 'pi pi-info-circle',
            rejectButtonStyleClass: "p-button-text p-button-text",
            acceptButtonStyleClass: "p-button-danger p-button-text",
            acceptIcon: "none",
            rejectIcon: "none",

            accept: async () => {
                let msg = await this.service.delete([item]);

                if (msg) {
                    this.layoutService.showErrorMessage(msg);
                    return;
                }

                this.items = this.items.filter((val) => val.id !== item.id);
                this.item = {};
                this.layoutService.showMessegeDeleted();
                this.loadPage();
            }
        });

    }

    async deleteSelected() {

        this.confirmationService.confirm({
            message: await this.languageService.translate('Are you sure you want to delete the selected records?'),
            header: await this.languageService.translate('Delete Confirmation'),
            icon: 'pi pi-info-circle',
            rejectButtonStyleClass: "p-button-text p-button-text",
            acceptButtonStyleClass: "p-button-danger p-button-text",
            acceptIcon: "none",
            rejectIcon: "none",

            accept: async () => {
                let msg = await this.service.delete(this.selectedItems || []);

                if (msg) {
                    this.layoutService.showErrorMessage(msg);
                    return;
                }

                this.items = this.items.filter((val) => !this.selectedItems?.includes(val));
                this.selectedItems = null;
                this.layoutService.showMessegeDeleted();

                this.loadPage();
            }
        });
    }


    async reset(isResetValue = true) {
        Object.entries(this.inputItems).forEach(([key, value]) => {
            if (isResetValue) {
                this.inputItems[key].value = this.inputItems[key].defaultValue;
            }
            this.inputItems[key].error = store.EMPTY;
        });

    }

    async showDialog() {
        this.dialog.display = true;
    }

    async closeDialog() {
        this.dialog.display = false;
        this.dialog.content = store.EMPTY;
    }

    findIndexById(id: string): number {
        let index = -1;
        for (let i = 0; i < this.items.length; i++) {
            if (this.items[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }

    onMoveToTarget(inputItem: any, event: any) {
        const itemSet = new Set();
        for (const item of event.items) {
            if (item.disabled) {
                if (!itemSet.has(item.name)) {
                    itemSet.add(item.name);
                    inputItem.source.push(item);
                    inputItem.target = inputItem.target.filter((x: any) => x.name !== item.name);
                }
            }
        }
    }

    filterSuggestion(event: AutoCompleteCompleteEvent) {
        this.suggestionFilters = this.suggestions.filter(item => {
            if (event.query == store.EMPTY)
                return true;

            return (this.utilService.normalize(item.label).indexOf(this.utilService.normalize(event.query)) == 0);
        });
    }

    async getSelectedColumns() {
        const selectedColumns = await this.cacheService.getObject(`column_${this.modelStr}`, true) as any[];
        if (selectedColumns) {
            this.ColumnsSelected = this.tableColumns.filter(x => selectedColumns.includes(x.id));
        } else {
            this.ColumnsSelected = this.tableColumns.filter(x => x.tableVisable == true);
        }

        await this.getColumnsInfo();
    }

    async getColumnsInfo() {
        const itemsSelected = this.ColumnsSelected?.map(x => { return x.id; });
        this.columns = this.tableColumns.filter(x => itemsSelected?.includes(x.id));
    }


    getIcon(model: any): string {
        if (!model) return '';

        return `pi ${this.layoutService.icons[model]}`;
    }

    // ---------------------------------------------------------
}
