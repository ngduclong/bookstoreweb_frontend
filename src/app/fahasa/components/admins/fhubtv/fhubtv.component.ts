import { Component, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { ActivatedRoute } from '@angular/router';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';
import { CacheService } from '@commons/CacheService';
import { AuthService } from '@services/admins/auth.service';
import { InputModel, ButtonModel, DialogModel, PaginationModel, SelectItemModel, AutoCompleteModel, AutoCompleteCompleteEvent, AutoCompleteSelectEvent } from '@models/component';
import { InputFType, LanguageType, severityButtonType } from '@models/enum';

import { FhubTvService as Service } from '@services/admins/fhubtv.service';
import { FhubTvModel as model } from '@models/admins/fhubtv';

import { CenterService } from '@services/admins/center.service';
import { CenterModel } from '@models/admins/center';

import { BookstoreService } from '@services/admins/bookstore.service';
import { BookstoreModel } from '@models/admins/bookstore';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';

/**
 * @author lamhung
 *
 */
@Component({
    templateUrl: './fhubtv.component.html',
})
export class FhubTvComponent implements OnInit {

    modelStr = "FhubTv";
    modelType = LanguageType.fhubtv;

    centerCode: string = '';

    titleText = '';

    items: model[] = [];
    item!: model;

    selectedItems!: model[] | null;

    bookstores: SelectItemModel[] = [];
    bookstoreSelected?: SelectItemModel;

    bookstoreList: BookstoreModel[] = [];

    centers: SelectItemModel[] = [];
    centerIdSelected?: string;

    inputItems: any = {};
    inputItemsArray: InputModel[] = [];

    tableColumns: InputModel[] = [];
    columns: InputModel[] = [];
    ColumnsSelected?: any[] = [];

    bsSearchSelected?: SelectItemModel;
    bsSearch: InputModel = { value: '', placeholder: '' };

    txtSearch: InputModel = { value: '', placeholder: '' };
    btnSearch: ButtonModel = {};
    btnAdd: ButtonModel = {};
    btnDelete: ButtonModel = {};
    btnCheckUpdate: ButtonModel = {};
    btnRestart: ButtonModel = {};
    btnSave: ButtonModel = {};
    btnCancel: ButtonModel = {};

    restartMenuItems: any = {};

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

    ref: DynamicDialogRef | undefined;

    isEditer = false;
    suggestions: AutoCompleteModel[] = [];
    suggestionFilters: AutoCompleteModel[] = [];
    isMobile: boolean = this.layoutService.isMobile();

    constructor(
        public layoutService: LayoutService,
        public languageService: LanguageService,
        private route: ActivatedRoute,
        private authService: AuthService,
        private confirmationService: ConfirmationService,
        public dialogService: DialogService,
        public utilService: UtilService,
        public cacheService: CacheService,
        public service: Service,
        public centerService: CenterService,
        public bookstoreService: BookstoreService,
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

        this.bookstores = [];
        this.bookstoreList = [];
        this.centers = [];

        await this.initComponent();
        await this.loadPage();

        this.layoutService.hideSkeleton();
    }

    async initComponent() {
        this.isEditer = await this.authService.isFhubTvEditer(this.centerCode);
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
                tableHeaderStyle: 'min-width: 15rem;',
                tableDisabled: true,
                tableVisable: true,
            },
            "serial": {
                id: 'serial' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Serial`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} serial`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.text,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 9rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "description": {
                id: 'description' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Description`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} description`),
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
                tableHeaderStyle: 'min-width: 9rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: false,
            },
            "center": {
                id: 'center' as keyof model,
                label: await this.languageService.translateType(LanguageType.center, "Center"),
                placeholder: await this.languageService.translateType(LanguageType.center, "Choose center"),
                required: true,
                error: '',
                value: undefined,
                defaultValue: undefined,
                optionSelected: undefined,
                options: this.centers,
                optionLabel: 'name',
                type: InputFType.dropdown,
                visable: !this.centerCode,
                icon: `pi ${this.layoutService.icons['Center']}`,
                severity: 'warning',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: (this.centerCode ? true : false),
                tableVisable: false,
            },
            "bookstore": {
                id: 'bookstore' as keyof model,
                label: await this.languageService.translateType(LanguageType.bookstore, "Bookstore"),
                placeholder: await this.languageService.translateType(LanguageType.bookstore, "Choose bookstore"),
                required: true,
                error: '',
                value: undefined,
                defaultValue: undefined,
                optionSelected: this.bookstoreSelected,
                options: this.bookstores,
                optionLabel: 'name',
                type: InputFType.dropdown,
                visable: true,
                severity: 'warning',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: '',
                tableDisabled: false,
                tableVisable: true,
            },
            "info": {
                id: 'info' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Info`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.textarea,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 16rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: true,
            },
            "isHorizontal": {
                id: 'isHorizontal' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} isHorizontal`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} isHorizontal`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                type: InputFType.boolean,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 13rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: false,
            },
            "isLock": {
                id: 'isLock' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} isLock`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} isLock`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                type: InputFType.boolean,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: false,
            },
            "isAutoShutdown": {
                id: 'isAutoShutdown' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} isAutoShutdown`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} isAutoShutdown`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                type: InputFType.boolean,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: false,
            },
            "isOnline": {
                id: 'isOnline' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} Status`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: false,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.network,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 10rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: true,
            },
            "uptime": {
                id: 'uptime' as keyof model,
                label: 'Uptime',
                required: false,
                error: '',
                value: undefined,
                defaultValue: false,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.uptime,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 8rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: false,
            },
            "videoSize": {
                id: 'videoSize' as keyof model,
                label: 'Video Size',
                required: false,
                error: '',
                value: undefined,
                defaultValue: false,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.text,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 9rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: false,
            },
            "videoFiles": {
                id: 'videoFiles' as keyof model,
                label: 'Video Files',
                required: false,
                error: '',
                value: undefined,
                defaultValue: false,
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.scroller,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 10rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: false,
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
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 9rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: true,
                tableVisable: false,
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
                tableBodyStyle: '',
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
                tableBodyStyle: '',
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
            // {
            //     label: await this.languageService.translate('Active') + " (active)",
            //     value: 'active'
            // },
            // {
            //     label: await this.languageService.translate('Deactive') + " (deactive)",
            //     value: 'deactive'
            // },
            {
                label: await this.languageService.translate('Online') + " (online)",
                value: 'online'
            },
            {
                label: await this.languageService.translate('Offline') + " (offline)",
                value: 'offline'
            },
            {
                label: await this.languageService.translate('Horizontal') + " (Horizontal)",
                value: 'Horizontal'
            },
            {
                label: await this.languageService.translate('Vertical') + " (Vertical)",
                value: 'Vertical'
            },
            {
                label: await this.languageService.translate('Lock Agent App') + " (LockAgentApp)",
                value: 'LockAgentApp'
            },
            {
                label: await this.languageService.translate('unLock Agent AppApp') + " (unLockAgentApp)",
                value: 'unLockAgentApp'
            },
            {
                label: await this.languageService.translate('Auto Shutdown') + " (AutoShutdown)",
                value: 'AutoShutdown'
            },
            {
                label: await this.languageService.translate('unAuto Shutdown') + " (unAutoShutdown)",
                value: 'unAutoShutdown'
            }
        ];

        this.bsSearch = {
            id: 'bsSearch',
            label: await this.languageService.translateType(LanguageType.bookstore, "Bookstore"),
            placeholder: await this.languageService.translateType(LanguageType.bookstore, "Choose bookstore"),
            required: true,
            error: '',
            value: undefined,
            defaultValue: [],
            min: store.MIN,
            max: store.MAX,
            type: InputFType.dropdown,
            visable: true,
        };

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

        this.btnCheckUpdate = {
            label: await this.languageService.translate('Update'),
            value: 'check_update',
            disabled: true,
            severity: severityButtonType.Danger.toString(),

        };

        this.btnRestart = {
            label: await this.languageService.translate('Restart'),
            disabled: true,
            severity: severityButtonType.Danger.toString(),
            menuItems: {
                Device: {
                    label: await this.languageService.translate('Restart Device'),
                    value: 'restart',
                },
                App: {
                    label: await this.languageService.translate('Restart App'),
                    value: 'restartFhubTv',
                }
            }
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

    openRestartMenu(menu: any, event: Event, item: any | null = null) {
        if (!item)
            this.restartMenuItems[0] = this.buildMenu(menu, null);
        else if (!this.restartMenuItems[item.id])
            this.restartMenuItems[item.id] = this.buildMenu(menu, item);

        menu.toggle(event);
    }

    buildMenu(menu: any, item: any): MenuItem[] {
        return [
            {
                label: this.btnRestart.menuItems.Device.label || 'Restart Device',
                command: () => {
                    this.setAction(this.btnRestart.menuItems.Device.value || '', item);
                    menu.hide();
                }
            },
            {
                label: this.btnRestart.menuItems.App.label || 'Restart App',
                command: () => {
                    this.setAction(this.btnRestart.menuItems.App.value || '', item);
                    menu.hide();
                }
            }
        ];
    }
    // ---------------------------------------------------------

    // ------------------ Event Method -------------------------
    async onPageChange(event: any) {
        this.pagination.rows = event.rows;
        this.pagination.page = event.page + 1;

        await this.loadPage();
    }

    async onSortChange(event: any) {
        if (event.field == 'center')
            event.field = 'bookstore.center';

        if (event.field == 'uptime')
            event.field = 'uptimeMins';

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
                    input.value = input.value.toUpperCase()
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

    async onChangeDropdown(event: any) {
        await this.loadListAll();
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
        await this.loadBookstoreList();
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

        if (this.centers.length > 0) {
            if (this.centers.length == 1) {
                this.inputItems['center'].optionSelected = this.centers[0];
                return;
            }

            if (this.centerIdSelected) {
                this.inputItems['center'].optionSelected = this.centers.find(x => x.id == this.centerIdSelected);
                this.centerIdSelected = '';
                return;
            }
        }
    }

    async loadBookstoreList() {
        if (this.bookstoreList.length == 0) {
            this.bookstoreList = await this.bookstoreService.getListAll(this.centerCode) as any;
        }

        if (this.bookstoreList.length > 0) {
            this.inputItems['bookstore'].options = [];

            (this.bookstoreList as BookstoreModel[]).forEach(x => {
                if (x.center?.id != this.inputItems['center'].optionSelected?.id) {
                    return;
                }

                let item: SelectItemModel = {
                    id: x.id,
                    name: x.code + " - " + x.name,
                    code: x.code,
                    filter: x.code + " - " + x.name,
                    disabled: !x.enabled,
                }
                this.inputItems['bookstore'].options.push(item);
            });

            if (this.inputItems['bookstore'].optionSelected)
                this.inputItems['bookstore'].optionSelected = ((this.inputItems['bookstore'].options as CenterModel[])).find(x => x.id == this.inputItems['bookstore'].optionSelected.id);
        }
    }

    async reLoad() {
        this.pagination.page = 1;
        await this.loadPage()
    }

    async loadPage() {
        let searchStr = this.isSearching ? this.txtSearch.value : '';
        this.items = await this.service.getList(this.pagination, searchStr, this.centerCode) as any;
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

        if (this.inputItems['center'].optionSelected)
            this.inputItems['center'].value = this.inputItems['center'].optionSelected?.id;
        else
            this.inputItems['center'].value = this.inputItems['center'].defaultValue;

        if (!await this.utilService.validateInput(this.inputItems['center'])) {
            rs = false;
        }

        if (this.inputItems['bookstore'].optionSelected)
            this.inputItems['bookstore'].value = this.inputItems['bookstore'].optionSelected?.id;
        else
            this.inputItems['bookstore'].value = this.inputItems['bookstore'].defaultValue;

        if (!await this.utilService.validateInput(this.inputItems['bookstore'])) {
            rs = false;
        }

        return rs;
    }

    async new(showDialog = true) {
        this.item = {};

        this.inputItems['center'].optionSelected = undefined;
        this.inputItems['bookstore'].optionSelected = undefined;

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

        this.centerIdSelected = await this.inputItems['bookstore']?.value?.center.id;

        await this.showDialog();

        this.inputItems['bookstore'].optionSelected = ((this.inputItems['bookstore'].options as CenterModel[])).find(x => x.id == this.inputItems['bookstore']?.value?.id);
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
                rs = await this.service.update(this.item, this.centerCode) || store.EMPTY;

                if (typeof rs != 'string') {
                    this.items[this.findIndexById(rs.id)] = rs;
                    this.layoutService.showMessegeUpdated();
                }
            } else {
                rs = await this.service.create(this.item, this.centerCode) || store.EMPTY;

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
                let msg = await this.service.delete([item], this.centerCode);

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
                let msg = await this.service.delete(this.selectedItems || [], this.centerCode);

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

    async setAction(action: string, item: model | null = null) {
        let body = '';
        let header = '';
        let msgAlert = '';
        switch (action) {
            case this.btnCheckUpdate.value:
                body = await this.languageService.translate('Are you sure you want to check update the selected records?');
                header = await this.languageService.translate('Check update Confirmation');
                msgAlert = await this.languageService.translate('Request check update completed');
                break;
            case this.btnRestart.menuItems.Device.value:
                body = await this.languageService.translate('Are you sure you want to restart Device the selected records?');
                header = await this.languageService.translate('Restart Device Confirmation');
                msgAlert = await this.languageService.translate('Request restart Device completed');
                break;
            case this.btnRestart.menuItems.App.value:
                body = await this.languageService.translate('Are you sure you want to restart App the selected records?');
                header = await this.languageService.translate('Restart App Confirmation');
                msgAlert = await this.languageService.translate('Request restart App completed');
                break;
            default:
                return;
        }

        this.confirmationService.confirm({
            message: body,
            header: header,
            icon: 'pi pi-info-circle',
            rejectButtonStyleClass: "p-button-text p-button-text",
            acceptButtonStyleClass: "p-button-danger p-button-text",
            acceptIcon: "none",
            rejectIcon: "none",

            accept: async () => {
                let msg = await this.service.checkUpdate(item ? [item] : (this.selectedItems || []), this.centerCode, action);

                if (msg) {
                    this.layoutService.showErrorMessage(msg);
                    return;
                }

                this.selectedItems = null;
                this.layoutService.showMessege(msgAlert);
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
