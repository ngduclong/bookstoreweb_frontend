import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { ConfirmationService } from 'primeng/api';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';
import { CacheService } from '@commons/CacheService';
import { InputModel, ButtonModel, DialogModel, PaginationModel, SelectItemModel, AutoCompleteModel, AutoCompleteCompleteEvent, AutoCompleteSelectEvent } from '@models/component';
import { InputFType, LanguageType, severityButtonType } from '@models/enum';

import { RoleService as Service } from '@services/admins/setting.service';
import { SettingModel as model } from '@models/admins/setting';

/**
 * @author lamhung
 *
 */
@Component({
    templateUrl: './setting.component.html',
})
export class SettingComponent implements OnInit {

    modelStr = "Setting";
    modelType = LanguageType.setting;

    titleText = '';

    items: model[] = [];
    item!: model;

    selectedItems!: model[] | null;

    inputItems: any = {};
    inputItemsArray: InputModel[] = [];

    types: any[] = store.TYPES;
    file?: File;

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
    invalidFileSizeMessageSummary: string = '';
    invalidFileSizeMessageDetail: string = '';

    pagination: PaginationModel = {
        page: 1,
        rows: store.MAX_ROW_DEFAULT,
        pageCount: 0,
        sortBy: 'created',
        order: -1,
    };

    canDelete = false;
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
            "settingKey": {
                id: 'settingKey' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} settingKey`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} settingKey`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: '',
                min: store.MIN,
                max: store.MAX,
                maxlength: store.MAX_STRING_LENGTH,
                type: InputFType.bscode,
                visable: true,
                icon: `pi ${this.layoutService.icons[this.modelStr]}`,
                severity: 'info',
                tableHeaderStyle: 'min-width: 15rem;',
                tableDisabled: true,
                tableVisable: true,
                editerDisabled: false,
            },
            "valueType": {
                id: 'valueType' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} valueType`),
                placeholder: await this.languageService.translateType(this.modelType, `Choose type`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: false,
                optionSelected: undefined,
                options: this.types,
                optionLabel: 'name',
                min: store.MIN,
                max: store.MAX,
                type: InputFType.dropdown,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: true,
                editerDisabled: false,
            },
            "settingValue": {
                id: 'settingValue' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} settingValue`),
                placeholder: await this.languageService.translateType(this.modelType, `Press ${this.modelStr.toLowerCase()} settingValue`),
                required: true,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.text,
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: false,
                tableVisable: true,
                editerDisabled: false,
            },
            "fileUrl": {
                id: 'fileUrl' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} fileUrl`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.link,
                visable: false,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: true,
                tableVisable: false,
                editerDisabled: true,
            },
            "file": {
                id: 'file' as keyof model,
                label: await this.languageService.translateType(this.modelType, `${this.modelStr} file`),
                placeholder: await this.languageService.translateType(this.modelType, `Choose file`),
                required: false,
                error: '',
                value: undefined,
                defaultValue: undefined,
                min: store.MIN,
                max: store.MAX,
                type: InputFType.uploadFile,
                maxFileSize: store.MAX_UPLOAD_FILE_SIZE,
                uploadFileAccept: '',
                visable: true,
                severity: 'info',
                tableHeaderStyle: 'min-width: 12rem;',
                tableBodyStyle: 'text-align: center;',
                tableDisabled: true,
                tableVisable: false,
                editerDisabled: false,
            },
            "enabled": {
                id: 'enabled' as keyof model,
                label: await this.languageService.translate("Active"),
                required: true,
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
                label: await this.languageService.translate('Deactive') + " (deactive)",
                value: 'deactive'
            },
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

        this.invalidFileSizeMessageSummary = await this.languageService.translate('%0% invalid', ['File upload']) + ',';
        this.invalidFileSizeMessageDetail = await this.languageService.translate('file size upload is maximum %0%', [`${store.MAX_UPLOAD_FILE_SIZE / store.Megabyte}MB`]);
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
            case 'settingKey':
                input.error = '';
                if (input.value) {
                    await this.utilService.validateInput(input);
                }
                break;
            case 'valueType':
                if (input.optionSelected?.name) {
                    if (input.optionSelected.name == 'File') {
                        this.inputItems['file'].visable = true;
                        this.inputItems['fileUrl'].visable = true;
                        this.inputItems['settingValue'].visable = false;
                        this.inputItems['settingValue'].editerDisabled = true;
                        this.inputItems['file'].uploadFileAccept = input.optionSelected?.accept;
                        break;
                    }
                }

                this.inputItems['file'].visable = false;
                this.inputItems['fileUrl'].visable = false;
                this.inputItems['settingValue'].visable = true;
                this.inputItems['settingValue'].editerDisabled = false;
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

    async onSelectedFiles(event: any) {
        if (event?.currentFiles.length > 0) {
            this.inputItems['file'].value = event.files[0];
            this.inputItems['fileUrl'].value = '';
        }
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

        if (!await this.utilService.validateInput(this.inputItems['settingKey'])) {
            rs = false;
        }

        this.inputItems['valueType'].value = this.inputItems['valueType'].optionSelected?.name;
        if (!await this.utilService.validateInput(this.inputItems['valueType'])) {
            rs = false;
        }

        if (this.inputItems['valueType'].value != 'File') {
            if (!await this.utilService.validateInput(this.inputItems['settingValue'])) {
                rs = false;
            }

            if (rs && this.inputItems['valueType'].value == 'Version') {
                if (!this.utilService.validateVersion(this.inputItems['settingValue'].value)) {
                    this.inputItems['settingValue'].error = await this.languageService.translate("%0% invalid", ['Version']) + ' (' + await this.languageService.translate("%0% or %1%", ['x.x', 'x.x.x']) + ')';
                    rs = false;
                }
            } else if (rs && this.inputItems['valueType'].value == 'TimeRange') {
                if (this.utilService.validateTimeRange(this.inputItems['settingValue'].value)) {
                    const range = this.inputItems['settingValue'].value.split('-');
                    const startTime = range[0].split(':');
                    const endTime = range[1].split(':');

                    const startHour = parseInt(startTime[0], 10);
                    const startMinute = parseInt(startTime[1], 10);
                    const endHour = parseInt(endTime[0], 10);
                    const endMinute = parseInt(endTime[1], 10);

                    const start = startHour * 60 + startMinute;
                    const end = endHour * 60 + endMinute;

                    if (start >= end) {
                        this.inputItems['settingValue'].error = await this.languageService.translate("End time must be greater than start time");
                        rs = false;
                    }
                } else {
                    this.inputItems['settingValue'].error = await this.languageService.translate("%0% invalid", ['Time']) + ' (hh:mm-hh:mm)';
                    rs = false;
                }
            }
        }

        return rs;
    }

    async new(showDialog = true) {
        this.item = {};

        await this.reset();

        this.inputItemsArray.forEach((data) => {
            if (data.type == InputFType.boolean)
                this.onChange(data);
        });

        this.inputItems['settingKey'].editerDisabled = false;
        this.inputItems['valueType'].editerDisabled = false;
        this.onChange(this.inputItems['valueType']);

        if (showDialog) {
            await this.showDialog();
        }
    }

    async edit(item: model) {
        await this.reset(false);
        this.inputItems['settingKey'].editerDisabled = true;
        this.inputItems['valueType'].editerDisabled = true;

        this.item = { ...item };

        this.inputItemsArray.forEach((data) => {
            data.value = this.item[data.id as keyof model] as any;

            if (data.type == InputFType.boolean)
                this.onChange(data);
        });


        this.inputItems['valueType'].optionSelected = this.types.find(x => x.code == this.inputItems['valueType'].value);
        if (this.inputItems['valueType'].optionSelected?.name == 'File') {
            if (this.inputItems['settingValue'].value) {
                this.inputItems['fileUrl'].value = String(this.inputItems['settingValue'].value);
            }
        }

        await this.onChange(this.inputItems['valueType']);
        await this.showDialog();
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
        if (this.item.settingKey?.trim()) {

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
            message: await this.languageService.translate('Are you sure you want to delete') + ' ' + item.settingKey + '?',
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

    // ---------------------------------------------------------
}
