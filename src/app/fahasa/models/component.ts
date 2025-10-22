import { InputFType, ReloadType } from './enum';

export interface InputModel {
    id?: string | '';
    name?: string | '';
    label?: string | '';
    placeholder?: string | '';
    placeholderSelect?: string | '';
    sourceHeader?: string | '';
    targetHeader?: string | '';
    source?: any | [];
    target?: any | [];
    value?: any | undefined;
    optionSelected?: any | undefined;
    options?: any | [];
    optionLabel?: string | '';
    defaultValue?: any | undefined;
    previousValue?: any | undefined;
    number?: number;
    error?: string | '';
    required?: boolean | false;
    disabled?: boolean | false;
    minlength?: number | 0;
    maxlength?: number | 3;
    min?: number | 0;
    max?: number | 100;
    minDate?: Date;
    disabledDates?: Date[];
    type?: InputFType;
    typeCache?: ReloadType | ReloadType.input;
    visable?: boolean;
    uploadUrl?: string;
    maxFileSize?: number;
    uploadFileAccept?: string;
    icon?: string;
    suffix?: string | '';
    severity?: string | '';
    tableHeaderStyle?: string | '';
    tableBodyStyle?: string | '';
    tableDisabled?: boolean;
    tableVisable?: boolean;
    header?: string;
    field?: string;
    editerDisabled?: boolean;
    editerClass?: string | '';
}

export interface ButtonModel {
    label?: string | '';
    icon?: string | '';
    value?: string | '';
    loading?: boolean | false;
    disabled?: boolean | false;
    severity?: String | '';
    visable?: boolean;
    menuItems?: any;
}

export interface CheckboxModel {
    id?: string | '';
    label?: string | '';
    value?: boolean | false;
    previousValue?: string | '';
    number?: number;
    error?: string | '';
    required?: boolean | false;
    disabled?: boolean | false;
    minlength?: number;
    maxlength?: number;
    min?: number;
    max?: number;
    type?: InputFType;
    typeCache?: ReloadType | ReloadType.checkbox;
    visable?: boolean;
}

export interface DialogModel {
    name?: string | '';
    title?: string | '';
    icon?: string | '';
    content?: string | '';
    link?: string | '';
    link_label?: string | '';
    link_title?: string | '';
    footer?: string | '';
    display: boolean;
}

export interface SelectItemModel<T = any> {
    id?: string | '';
    label?: string;
    value?: T;
    styleClass?: string;
    icon?: string;
    title?: string;
    name?: string | '';
    code?: string | '';
    filter?: string | '';
    parent_code?: string | '';
    disabled?: boolean;
    typeCache?: ReloadType | ReloadType.select;
    visable?: boolean;
}

export interface PaginationModel {
    first?: number;
    rows: number;
    page: number;
    pageCount: number;
    sortBy?: string;
    order?: number;
}

export interface AutoCompleteModel {
    label: string;
    value: string;
}

export interface AutoCompleteCompleteEvent {
    originalEvent: Event;
    query: string;
}

export interface AutoCompleteSelectEvent {
    originalEvent: Event;
    value: string;
}

export interface UploadEvent {
    originalEvent: Event;
    files: File[];
}