export enum InputFType {
    text = 'text',
    textarea = 'textarea',
    textareaJson = 'textareaJson',
    number = 'number',
    boolean = 'boolean',
    date = 'date',
    expiredDate = 'expiredDate',
    datetime = 'datetime',
    email = 'email',
    dropdown = 'dropdown',
    pickList = 'pickList',
    uploadVideo = 'uploadVideo',
    uploadFile = 'uploadFile',
    telephone = 'telephone',
    password = 'password',
    tax = 'tax',
    link = 'link',
    percent = 'percent',
    network = 'network',
    code = 'code',
    bscode = 'bscode',
    status = 'status',
    uptime = 'uptime',
    scroller = 'scroller',
}

export enum ReloadType {
    input = 'input',
    select = 'select',
    checkbox = 'checkbox',
    pickList = 'pickList',
    autocomplete = 'autocomplete',
    number = 'number',
}

export enum NormalizeType {
    normal = 'normal',
    vietnam = 'vietnam',
    city = 'city',
    district = 'district',
    ward = 'ward',
}

export enum PageResult {
    fail = 'input',
    select = 'select',
}

export enum RequestResult {
    Fail = 'Fail',
    Success = 'Success',
    SAVE_IS_COMLETE = 'SAVE_IS_COMLETE',
    INVOICE_EXPORTED = 'INVOICE_EXPORTED',
    INVOICE_HAS_BEEN_EXPORTED = 'INVOICE_HAS_BEEN_EXPORTED',
    ORDER_IS_VALID = 'ORDER_IS_VALID',
    DATA_RESPONSE_EMPTY = 'Data response is empty!',
    DUPLICATE_ORDER_EXPORT_INVOICE = 'DUPLICATE_ORDER_EXPORT_INVOICE',
}

export enum LanguageType {
    default = 'default',
    center = 'center',
    bookstore = 'bookstore',
    client = 'client',
    clientGroup = 'clientGroup',
    video = 'video',
    fhubtv = 'fhubtv',
    user = 'user',
    role = 'role',
    setting = 'setting',
    log = 'log',
    error = 'error',
    success = 'success',
}

export enum severityType {
    Info = 'info',
    Success = 'success',
    Warn = 'warn',
    Error = 'error',
    Secondary = 'secondary',
    Contrast = 'contrast',
}

export enum severityButtonType {
    Primary = '',
    Secondary = 'secondary',
    Success = 'success',
    Info = 'info',
    Warning = 'warning',
    Help = 'help',
    Danger = 'danger',
    Contrast = 'contrast',
}
