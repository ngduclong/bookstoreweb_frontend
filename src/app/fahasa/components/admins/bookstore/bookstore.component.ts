import { Component, OnInit } from '@angular/core';
import { LayoutService, store, MessageDefault } from '@commons/GlobalService';
import { ActivatedRoute } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';
import { CacheService } from '@commons/CacheService';
import { InputModel, ButtonModel, DialogModel, PaginationModel, SelectItemModel, AutoCompleteModel, AutoCompleteCompleteEvent, AutoCompleteSelectEvent } from '@models/component';
import { InputFType, LanguageType, severityButtonType } from '@models/enum';

import { BookstoreService as Service } from '@services/admins/bookstore.service';
import { BookstoreModel as model } from '@models/admins/bookstore';

import { CenterService } from '@services/admins/center.service';
import { CenterModel } from '@models/admins/center';

/**
 * @author lamhung
 *
 */
@Component({
    templateUrl: './bookstore.component.html',
})
export class BookstoreComponent implements OnInit {

    modelStr = "Bookstore";
    modelType = LanguageType.bookstore;

    centerCode: string = '';

    titleText = '';

    items: model[] = [];
    item!: model;

    selectedItems!: model[] | null;

    centers: SelectItemModel[] = [];
    centerSelected?: SelectItemModel;

    inputItems: any = {};
    inputItemsArray: InputModel[] = [];

    tableColumns: InputModel[] = [];
    columns: InputModel[] = [];
    ColumnsSelected?: any[] = [];

    txtSearch: InputModel = { value: '', placeholder: '' };
    btnSearch: ButtonModel = {};
    btnAdd: ButtonModel = {};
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

    isEditer = false;
    suggestions: AutoCompleteModel[] = [];
    suggestionFilters: AutoCompleteModel[] = [];
    isMobile: boolean = this.layoutService.isMobile();

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
        private route: ActivatedRoute,
        private confirmationService: ConfirmationService,
        public utilService: UtilService,
        public cacheService: CacheService,
        public service: Service,
        public centerService: CenterService,
    ) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            let code = '';
            if (params.has('centerCode')) {
                code = params.get('centerCode') || store.EMPTY;
                if (this.utilService.parseString(code)) {
                    code = this.utilService.parseString(code);
                }
            }
            if (code != this.centerCode || !this.centerCode) {
                this.centerCode = code;
                this.init();
            }
        });
    }

    // ------------------ init -------------------------

    async init() {
        this.layoutService.showSkeleton();

        this.centers = [];

        await this.initComponent();
        await this.loadPage();

        this.layoutService.hideSkeleton();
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
                icon: `pi ${this.layoutService.icons[this.modelStr]}`,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableDisabled: true,
                tableVisable: true,
            },
            "code": {
                id: 'code' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Code`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} code`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.bscode,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "center": {
                id: 'center' as keyof model,
                label: await this.languageService.translateType(LanguageType.center, "Center"),
                placeholder: await this.languageService.translateType(LanguageType.center, "Choose center"),
                required: true,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.dropdown,
                visable: true,
                icon: `pi ${this.layoutService.icons['Center']}`,
                severity: 'warning',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "enabled": {
                id: 'enabled' as keyof model,
                label: await this.languageService.translate("Active"),
                required: false,
                error: '',
                value: undefined,
                defaultValue: true,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.boolean,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 9rem;',
                tableBodyStyle: 'text-align: center;',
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
                tableVisable: false,
            },
            "updated": {
                id: 'updated' as keyof model,
                label: await this.languageService.translate("Updated"),
                required: false,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.date,
                visable: false,
                severity: 'secondary',
                tableHeaderStyle: 'min-width: 12rem;',
                tableDisabled: false,
                tableVisable: false,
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
                tableVisable: false,
            },
            "updatedBy": {
                id: 'updatedBy' as keyof model,
                label: await this.languageService.translate("UpdatedBy"),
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
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: false,
            },
        };

        this.utilService.addPropertiesInput(this.inputItems);
        this.inputItemsArray = this.utilService.parseColumnArray(this.inputItems);
        this.tableColumns = this.utilService.filterTableColumns(this.inputItemsArray);
        await this.getSelectedColumns();

        this.suggestions = [
            {
                label: await this.languageService.translate('Active') + " (active)",
                value: 'active'
            },
            {
                label: await this.languageService.translate('Deative') + " (deactive)",
                value: 'deactive'
            }
        ];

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

        this.btnAdd = {
            label: await this.languageService.translate('Add'),
            disabled: true,
            severity: severityButtonType.Success.toString()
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

        await this.loadPage()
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
            case 'code':
                input.error = '';
                if (input.value) {
                    await this.utilService.validateInput(input);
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
    async loadListAll() {
        await this.loadCenterList();
    }

    async loadCenterList() {
        if (this.centers.length == 0) {
            let centerList = await this.centerService.getListAll(this.centerCode) as any;

            if (centerList) {
                (centerList as CenterModel[]).forEach(x => {
                    let item: SelectItemModel = {
                        id: x.id,
                        name: x.code + " - " + x.name,
                        code: x.code,
                        filter: x.code + " - " + x.name,
                        disabled: !x.enabled,
                    }
                    this.centers.push(item);
                });

                if (centerList.length > 1) {
                    this.inputItems['center'].visable = true;
                }
            }
        }
    }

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
        if (!await this.utilService.validateInput(this.inputItems['code'])) {
            rs = false;
        }

        if (this.centerSelected)
            this.inputItems['center'].value = this.centerSelected?.id;
        else
            this.inputItems['center'].value = this.inputItems['center'].defaultValue;

        if (!await this.utilService.validateInput(this.inputItems['center'])) {
            rs = false;
        }

        return rs;
    }

    async new(showDialog = true) {
        this.item = {};
        this.centerSelected = undefined;

        await this.reset();

        if (showDialog) {
            await this.showDialog();
        }
    }

    async edit(item: model) {
        await this.reset(false);

        this.item = { ...item };

        this.inputItemsArray.forEach((data) => {
            data.value = this.item[data.id as keyof model] as any;
        });

        await this.showDialog();

        this.centerSelected = this.centers.find(x => x.id == this.inputItems['center']?.value?.id);
    }

    async save() {
        await this.reset(false);

        if (!await this.isInvalid()) {
            return;
        }

        this.inputItemsArray.forEach((data) => {
            this.item[data.id as keyof model] = data.value as any;
        });

        let rs: any;
        if (this.item.name?.trim()) {

            if (this.item.id) {
                rs = await this.service.update(this.item) || store.EMPTY;

                if (typeof rs != 'string') {
                    this.items[this.findIndexById(rs.id)] = rs;
                    this.layoutService.showMessegeUpdated();
                }
            } else {
                rs = await this.service.create(this.item) || store.EMPTY;

                if (typeof rs != 'string') {
                    this.items.push(rs);
                    this.layoutService.showMessegeAdded();
                }
            }

            if (typeof rs == 'string' && rs) {
                this.layoutService.showErrorMessage(rs);
                return;
            }

            this.new(false);
            this.items = [...this.items];
            this.loadPage();
            this.closeDialog();
        }
    }

    async delete(item: model) {

        this.confirmationService.confirm({
            message: await this.languageService.translate('Are you sure you want to delete') + ' ' + item.name + '?',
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

        await this.loadListAll();
    }

    async showDialog() {
        await this.loadListAll();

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

    // ---------------------------------------------------------
}
