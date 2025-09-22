import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { InputModel, PaginationModel } from '@models/component';
import { InputFType, NormalizeType, LanguageType } from '@models/enum';
import { LanguageService } from '@services/commons/language.service';
import { LogService, LogType } from "@commons/LogService";
import { store, MessageDefault } from "@commons/GlobalService";
import { ProductModel } from "@models/product";
import { BookstoreModel } from '@models/admins/bookstore';
import { CacheService } from '@commons/CacheService';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class UtilService {
  TokenErrors: any = [
    "TokenExpiredError"
  ];
  mapVnText: any = {
    'à': 'a', 'á': 'a', 'ả': 'a', 'ã': 'a', 'ạ': 'a',
    'ằ': 'a', 'ắ': 'a', 'ẳ': 'a', 'ẵ': 'a', 'ặ': 'a',
    'ầ': 'a', 'ấ': 'a', 'ẩ': 'a', 'ẫ': 'a', 'ậ': 'a',
    'è': 'e', 'é': 'e', 'ẻ': 'e', 'ẽ': 'e', 'ẹ': 'e',
    'ề': 'e', 'ế': 'e', 'ể': 'e', 'ễ': 'e', 'ệ': 'e',
    'ì': 'i', 'í': 'i', 'ỉ': 'i', 'ĩ': 'i', 'ị': 'i',
    'ò': 'o', 'ó': 'o', 'ỏ': 'o', 'õ': 'o', 'ọ': 'o',
    'ồ': 'o', 'ố': 'o', 'ổ': 'o', 'ỗ': 'o', 'ộ': 'o',
    'ờ': 'o', 'ớ': 'o', 'ở': 'o', 'ỡ': 'o', 'ợ': 'o',
    'ù': 'u', 'ú': 'u', 'ủ': 'u', 'ũ': 'u', 'ụ': 'u',
    'ừ': 'u', 'ứ': 'u', 'ử': 'u', 'ữ': 'u', 'ự': 'u',
    'ỳ': 'y', 'ý': 'y', 'ỷ': 'y', 'ỹ': 'y', 'ỵ': 'y',
    'đ': 'd', 'ô': 'o', 'â': 'a', 'ă': 'a', 'ư': 'u',
    'ê': 'e', 'ơ': 'o',
    'À': 'A', 'Á': 'A', 'Ả': 'A', 'Ã': 'A', 'Ạ': 'A',
    'Ằ': 'A', 'Ắ': 'A', 'Ẳ': 'A', 'Ẵ': 'A', 'Ặ': 'A',
    'Ầ': 'A', 'Ấ': 'A', 'Ẩ': 'A', 'Ẫ': 'A', 'Ậ': 'A',
    'È': 'E', 'É': 'E', 'Ẻ': 'E', 'Ẽ': 'E', 'Ẹ': 'E',
    'Ề': 'E', 'Ế': 'E', 'Ể': 'E', 'Ễ': 'E', 'Ệ': 'E',
    'Ì': 'I', 'Í': 'I', 'Ỉ': 'I', 'Ĩ': 'I', 'Ị': 'I',
    'Ò': 'O', 'Ó': 'O', 'Ỏ': 'O', 'Õ': 'O', 'Ọ': 'O',
    'Ồ': 'O', 'Ố': 'O', 'Ổ': 'O', 'Ỗ': 'O', 'Ộ': 'O',
    'Ờ': 'O', 'Ớ': 'O', 'Ở': 'O', 'Ỡ': 'O', 'Ợ': 'O',
    'Ù': 'U', 'Ú': 'U', 'Ủ': 'U', 'Ũ': 'U', 'Ụ': 'U',
    'Ừ': 'U', 'Ứ': 'U', 'Ử': 'U', 'Ữ': 'U', 'Ự': 'U',
    'Ỳ': 'Y', 'Ý': 'Y', 'Ỷ': 'Y', 'Ỹ': 'Y', 'Ỵ': 'Y',
    'Đ': 'D', 'Ô': 'O', 'Â': 'A', 'Ă': 'A', 'Ư': 'U',
    'Ê': 'E', 'Ơ': 'O',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
    '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  };

  isLoading: boolean = false;

  constructor(
    private router: Router,
    private languageService: LanguageService,
    private logService: LogService,
    private cacheService: CacheService,
  ) { }

  isSelectedVietNam(code: string = store.COUNTRY): boolean {
    return code == store.COUNTRY;
  }
  isError(item: InputModel): boolean {
    return (item.error != '');
  }
  isDisabled(item: InputModel): boolean {
    return item.disabled ?? false;
  }
  validatePhone(data: string = ''): boolean {
    var filter = /^(0[1-9]|84[1-9])\d{8,9}$/;
    return filter.test(data);
  }
  validateEmail(data: string = ''): boolean {
    var filter = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
    return filter.test(data);
  }
  validateTime(data: string = ''): boolean {
    var filter = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    return filter.test(data);
  }
  validateTimeRange(data: string = ''): boolean {
    var filter = /^(?:[01]\d|2[0-3]):[0-5]\d-(?:[01]\d|2[0-3]):[0-5]\d$/;
    return filter.test(data);
  }
  validateVersion(data: string = ''): boolean {
    var filter = /^([0-9]{1,2}\.[0-9]{1,2})(\.[0-9]{1,2})?$/;
    return filter.test(data);
  }
  async validateInput(item: InputModel, isSetErrorMsg = true, isCheckFormat = false): Promise<boolean> {
    item.value = this.parseInput(item.value, item.type || InputFType.text) as any;
    if (isSetErrorMsg) {
      item.error = '';
    }

    // validate length
    if (item.required || !isSetErrorMsg) {
      if (item.type === InputFType.pickList) {
        if ((item.value.length == 0)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("Please select at least one item");
          }
          return false;
        }
        return true;
      }

      if (!item.value) {
        if (isSetErrorMsg) {
          item.error = await this.languageService.translate("This field must not be blank");
        }
        return false;
      }
    }

    if (!!item.minlength) {
      if (item.minlength > item.value.length) {
        switch (item.type) {
          case InputFType.number:
            if (isSetErrorMsg) {
              item.error = await this.languageService.translate("%0% must be %1% number", [this.parseString(item.label), this.parseString(item.minlength.toString())]);
            }
            return false;
          case InputFType.text:
          case InputFType.tax:
            if (isSetErrorMsg) {
              item.error = await this.languageService.translate("%0% must be %1% characters", [this.parseString(item.label), this.parseString(item.minlength.toString())]);
            }
            return false;
        }
      }
    }

    if (!!item.maxlength) {
      if (item.maxlength < item.value.length) {
        switch (item.type) {
          case InputFType.number:
            if (isSetErrorMsg) {
              item.error = await this.languageService.translate("%0% must be maximum %1% number", [this.parseString(item.label), this.parseString(item.maxlength.toString())]);
            }
            return false;
          case InputFType.text:
          case InputFType.tax:
            if (isSetErrorMsg) {
              item.error = await this.languageService.translate("%0% must be %1% characters", [this.parseString(item.label), this.parseString(item.maxlength.toString())]);
            }
            return false;
        }
      }
    }

    if (item.type == InputFType.number) {
      if (!!item.min) {
        if (item.min > item.value) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% must be %1% number", [this.parseString(item.label), this.parseString(item.min.toString())]);
          }
          return false;
        }
      }

      if (!!item.max) {
        if (item.max < item.value) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% must be maximum %1% number", [this.parseString(item.label), this.parseString(item.max.toString())]);
          }
          return false;
        }
      }
    }

    // validate format
    if (item.required || isCheckFormat) {
      if (item.type === InputFType.email) {
        if (!this.validateEmail(item.value)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type === InputFType.telephone) {
        if (!this.validatePhone(item.value)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("Phone number must consist of 10 digits, starting with 0");
          }
          return false;
        }
      }

      if (item.type == InputFType.number) {
        if (isNaN(parseInt(item.value))) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type == InputFType.tax) {
        if (!this.validateTaxcode(item.value)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type === InputFType.textareaJson) {
        if (item.value && !this.parseJson(item.value)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type === InputFType.code) {
        if (item.value != this.parseCode(item.value)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type === InputFType.bscode) {
        if (item.value != this.parseBSCode(item.value)) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type === InputFType.uploadVideo) {
        if (!item.value.endsWith('.mp4') || !store.ALLOWP_REFIX_URLS.some(prefix => item.value.startsWith(prefix))) {
          if (isSetErrorMsg) {
            item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
          }
          return false;
        }
      }

      if (item.type === InputFType.password) {
        if (item.value.length > 0) {
          if (item.value.length < (item.minlength || 6)) {
            if (isSetErrorMsg) {
              item.error = await this.languageService.translateType(LanguageType.error, 'The password needs to be at least 6 characters long.');
            }
            return false;
          }

          if (!this.validatePassword(item.value)) {
            if (isSetErrorMsg) {
              item.error = await this.languageService.translate("%0% invalid", [this.parseString(item.label)]);
            }
            return false;
          }
        }
      }
    }

    return true;
  }
  async validate(item: InputModel): Promise<string> {
    await this.validateInput(item);
    return item.error ?? store.EMPTY;
  }
  parseInput(data: any, type: InputFType) {
    switch (type) {
      case InputFType.pickList:
        if (!data) {
          return [];
        }
        return data;
      case InputFType.percent:
      case InputFType.number:
        if (typeof data !== 'number') {
          data = parseFloat(data);
          if (isNaN(data)) {
            return 0;
          }
        }
        return data;
      case InputFType.password:
        if (!data) {
          return store.EMPTY;
        }
        return data;
      default:
        if (!data) {
          return store.EMPTY;
        }
    }
    return data.trim();
  }
  parseString(data: string = '') {
    return data.trim();
  }
  parseInt(data: string = '') {
    return parseInt(data?.trim());
  }
  normalize(value: string = '', type: NormalizeType = NormalizeType.normal): string {
    let rs = value.toLowerCase()
      .trim()
      .split('')
      .map(char => this.mapVnText[char] ?? char)
      .join('')
      .replace(/[^a-z0-9]/g, '')
      .trim()
      .replace(/\s+/g, ' ');

    switch (type) {
      case NormalizeType.city:
        rs = rs.replace('thanh pho', '')
          .replace('tinh', '')
          .replace('tp', '')
          .replace(/\s/g, "");
        break;
      case NormalizeType.district:
        rs = rs.replace('quan', 'q')
          .replace(/\s/g, "");
        break;
      case NormalizeType.ward:
        rs = rs.replace('phuong', 'p')
          .replace(/\s/g, "");
        break;
    }

    return rs;
  }

  validatePassword(value: string = ''): boolean {
    const passwordNomalize = value.trim()
      .split('')
      .map(char => this.mapVnText[char] ?? char)
      .join('')
      .replace(/\s+/g, '');

    return (value == passwordNomalize);
  }

  parsePhone(value: string = ''): string {
    let numbersArray = value.match(/\d+/g);
    return numbersArray ? numbersArray.join('') : '';
  }

  parseProduct(product: ProductModel): ProductModel {
    if (product) {
      product.name = product.name ? product.name.trim() : store.EMPTY;
      product.priceStr = product.price ? this.formatCurrency(product.price) : store.EMPTY;
      product.productDescription = product.productDescription || store.EMPTY;

      if (product.productPromotion) {
        product.priceStr = product.productPromotion.special_price ? this.formatCurrency(product.productPromotion.special_price) : store.EMPTY;
        product.priceOldStr = product.productPromotion.price ? this.formatCurrency(product.productPromotion.price) : store.EMPTY;
        product.discountPercentStr = product.productPromotion.discount ? ("- " + product.productPromotion.discount.toFixed(0) + " %") : store.EMPTY;
      };

    }

    return product;
  }

  parseBookstore(bookstore: BookstoreModel): BookstoreModel {
    if (bookstore) {
      bookstore.name = bookstore.name ? bookstore.name.trim() : store.EMPTY;
      bookstore.code = bookstore.code ? bookstore.code.trim() : store.EMPTY;
    }

    return bookstore;
  }

  async getErrorMessageResponse(error: any) {
    let rs = '';

    await this.validateError(error?.error);

    // if ((error as any)?.status == 400 || (error as any)?.status == 403) {
    if ((error as any)?.error?.message) {
      rs = await this.languageService.translateType(LanguageType.error, (error as any).error.message);
    } else if ((error as any)?.ok == false) {
      rs = await this.languageService.translateType(LanguageType.error, MessageDefault.reponseError);
    }

    if (!rs && (error as any)?.message) {
      rs = await this.languageService.translateType(LanguageType.error, (error as any).message);
    }
    // }

    if (!rs) {
      rs = await this.languageService.translateType(LanguageType.error, MessageDefault.reponseError);
      this.logService.log(rs, LogType.Error);
    }

    return rs;
  }

  async validateError(data: any) {
    if (!data)
      return;

    if (data.jwtExpired || this.TokenErrors.includes(data?.error?.name)) {
      this.cacheService.remove('auth', false);
      this.router.navigate(['/login']);
    } else if (data?.user) {

      if (data.user.roles?.length) {
        if (data.user.roles[0].isShowAutoTv)
          data.user.homePage = `/admins/client/${data.user.roles[0].code}`;
        else
          data.user.homePage = `/admins/fhubtv/${data.user.roles[0].code}`;
      } else if (data.user.isAdmin) {
        data.user.homePage = `/admins/center`;
      }

      this.cacheService.set('auth', JSON.stringify(data.user), false);
      this.router.navigate([data.user.homePage]).then(() => {
        window.location.reload();
      });
    }
  }

  async setPagination(pagination: PaginationModel, data: any) {
    if (data) {
      pagination.page = Number.parseInt(data.page);
      pagination.pageCount = Number.parseInt(data.count);
    }
  }

  validateTaxcode(taxCode: string) {
    try {
      let taxCodeSplit = taxCode.split("-");
      if (taxCodeSplit.length > 2) {
        return false;
      }
      if (taxCodeSplit.length == 2) {
        let branchId = parseInt(taxCodeSplit[1]);
        if (branchId < 1 || branchId > 999) {
          return false;
        }
      }
      let taxId = taxCodeSplit[0];
      if (taxId.length != 10) {
        return false;
      }
      let nArr = [];
      for (let i = 0; i < 10; i++) {
        nArr[i] = parseInt(taxId.substring(i, i + 1));
      }
      // MOD(10-(S1*31+ S2*29 + S3*23 + S4*19 + S5*17 + S6*13 + S7*7 + S8*5 + S9*3),11) = S10
      let t = nArr[0] * 31
        + nArr[1] * 29
        + nArr[2] * 23
        + nArr[3] * 19
        + nArr[4] * 17
        + nArr[5] * 13
        + nArr[6] * 7
        + nArr[7] * 5
        + nArr[8] * 3;
      t = 10 - t;
      t = this.mod(t, 11);
      if (t != nArr[9]) {
        return false;
      }
      return true;
    } catch (ex) { }
    return false;
  };

  mod(n: any, m: any) {
    var remain = n % m;
    return Math.floor(remain >= 0 ? remain : remain + m);
  };

  isNumber(value: string) {
    return !isNaN(parseInt(value));
  }

  parseBarcode(value: string) {
    return value
      .trim()
      .split('')
      .map(char => this.mapVnText[char] ?? char)
      .join('')
      .trim();
  }

  parseJson(value: any, toStringAll = false) {
    try {
      if (value) {
        let valueParsed = value.replace(/=/g, ':')
          .replace(/[{ }]/g, '')
          .replace(/\n/g, ', ')
          .replace(/(\w+):/g, '"$1":')
          .replace(/:([^",\n\r]+)/g, ':"$1"');

        let jsonObj = JSON.parse(`{${valueParsed}}`);

        if (!toStringAll) {
          for (const key in jsonObj) {
            if (jsonObj[key].toLowerCase() == 'true') {
              jsonObj[key] = true;
            } else if (jsonObj[key].toLowerCase() == 'false') {
              jsonObj[key] = false;
            } else if (!isNaN(parseInt(jsonObj[key]))) {
              let nums = jsonObj[key].split('.');
              if (nums.length == 2) {
                jsonObj[key] = parseFloat(jsonObj[key]);
              } else if (nums.length == 1) {
                jsonObj[key] = parseInt(jsonObj[key]);
              }
            }
          }
        }

        return jsonObj;
      }
    } catch (ex) {
      try {
        return JSON.parse(value);
      } catch (err) { }
    }

    return null;
  }

  formatCurrency(value: any, symbol: string = ' đ') {
    value = Math.round(value);
    value = String(value).replace(/(.)(?=(\d{3})+$)/g, '$1.');

    return value + symbol;
  }

  setCharAt(str: any, index: any) {
    if (index > str.length - 1) return str;
  }

  parseDiscountPercent(specialPrice: number, price: number): string {
    if (specialPrice <= 0) {
      return store.EMPTY;
    }
    if (price < 0) {
      return store.EMPTY;
    }
    if (specialPrice > price) {
      return store.EMPTY;
    }

    const discountPercent = ((price - specialPrice) / price) * 100;
    return "- " + discountPercent.toFixed(0) + " %";
  }

  getHostUrl(): string {
    const origin = `${window.location.protocol}//${window.location.hostname}${window.location.port ? ':' + window.location.port : ''}`;
    return origin;
  }

  parseDate(date: Date, isFirstDay = false, isEndDay = false) {
    if (!date) {
      return null;
    }

    date = this.ensureDate(date);

    if (isFirstDay) {
      date.setHours(0, 0, 0, 0);
    } else if (isEndDay) {
      date.setHours(23, 59, 59, 999);
    }

    return date;
  }

  parseSortField(field: string) {
    switch (field) {
      case 'center':
        field = 'center.code';
        break;
      case 'bookstore':
        field = 'bookstore.code';
        break;
      case 'bookstore.center':
        field = 'bookstore.center.code';
        break;
      case 'clients':
        field = 'clients.code';
        break;
      case 'clientGroups':
        field = 'clientGroups.code';
        break;
      case 'roles':
        field = 'roles.name';
        break;
      case 'updatedBy':
        field = 'updatedBy.name';
        break;
      case 'createdBy':
        field = 'createdBy.name';
        break;
    }

    return field;
  }

  parseCode(value: string = '') {
    return value.toUpperCase()
      .trim()
      .split('')
      .map(char => this.mapVnText[char] ?? char)
      .join('')
      .replace(/[^A-Z0-9]/g, ' ')
      .trim()
      .replace(/\s+/g, '_');
  }

  parseBSCode(value: string = '') {
    return value.trim()
      .split('')
      .map(char => this.mapVnText[char] ?? char)
      .join('')
      .replace(/[^A-Za-z0-9]/g, ' ')
      .trim()
      .replace(/\s+/g, '_');
  }

  formatDate(date: Date, showTime: boolean = false): string {
    if (!date) {
      return '';
    }

    date = this.ensureDate(date);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return showTime ? `${day}/${month}/${year} ${hours}:${minutes}` : `${day}/${month}/${year}`;
  }

  ensureDate(date: any): Date {
    if (!(date instanceof Date)) {
      // Attempt to parse date if it's not already a Date object
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) {
        // Handle invalid date here, if necessary
        throw new Error('Invalid date');
      }
      return parsedDate;
    }
    return date;
  }

  getDates(minDate: Date, maxDate: Date): Date[] {
    const dates: Date[] = [];
    let currentDate = new Date(minDate);
    currentDate.setDate(currentDate.getDate() + 1);

    while (currentDate < maxDate) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
  }

  isExpired(date: any): boolean {
    if (!date) {
      return false;
    }

    date = this.ensureDate(date);

    if (date > (new Date())) {
      return true;
    }

    return false;
  }

  getSeverity(status: any): any {
    if (typeof status == 'boolean') {
      return status ? 'success' : 'danger';
    }

    switch (status) {

      case 'online':
        return 'success';

      case 'offline':
        return 'danger';

      case 'new':
        return 'info';

      case 'negotiation':
        return 'warning';

      case 'renewal':
        return null;
    }

    return null;
  }

  getValidSeverity(value: string | undefined): 'success' | 'info' | 'warning' | 'danger' | 'secondary' | 'contrast' | undefined {
    const validValues: ('success' | 'info' | 'warning' | 'danger' | 'secondary' | 'contrast')[] = ['success', 'info', 'warning', 'danger', 'secondary', 'contrast'];
    return validValues.includes(value as any) ? (value as 'success' | 'info' | 'warning' | 'danger' | 'secondary' | 'contrast') : undefined;
  }

  getSeverityExpired(date: any): any {
    if (!date) {
      return null;
    }

    date = this.ensureDate(date);
    let now = new Date();

    if (now.getDate() == date.getDate()) {
      return 'warning';
    } else if (date < now) {
      return 'danger';
    }

    return 'info';
  }

  async checkVideoUrl(url: string) {
    try {
      const response = await fetch(url, {
        method: 'HEAD',
        headers: {
          'Accept': 'video/mp4',
        },
      });

      if (response.ok) {
        return true;
      }
    } catch (error) {
      console.error(`URL error: ${url}`);
    }
    return false;
  }

  getUrlShort(url: string = '') {
    if (!url)
      return url;

    url = url.replaceAll('%20', ' ');
    const urlNew = url.split('/');
    return urlNew[urlNew.length - 1];
  }

  getFileExtension(url: string = '') {
    if (!url)
      return url;

    let urls = url.split('.');

    if (urls.length > 1) {
      return urls[(urls.length - 1)].toLowerCase();
    }

    return '';
  }

  addPropertiesInput(inputItems: any) {
    Object.keys(inputItems).forEach((key) => {
      const value = inputItems[key];

      inputItems[key] = {
        ...value,
        name: `column_${key}`,
        header: value.label,
        field: value.label,
        disabled: value.tableDisabled
      } as InputModel;
    });
  }

  parseColumnArray(inputItems: InputModel[]) {
    return Object.entries(inputItems).map(([key, value]) => { return value as InputModel; })
  }

  filterTableColumns(inputItems: InputModel[]) {
    let newInputItems = JSON.parse(JSON.stringify(inputItems));
    return Object.entries(newInputItems).map(([key, value]) => { return value as InputModel; })
      .filter(x => !(x.tableDisabled && !x.tableVisable));
  }

  getValueByObject(object: any, suffix: string = '') {
    if (!object && object != 0)
      return object;

    if (typeof object == 'object') {

      let rs = (object.code ? `${object.code}` : '');
      rs += (object.name ? `${rs ? '-' : ''}${object.name}` : '');

      return rs;
    }

    return object + (suffix ? ` ${suffix}` : '');
  }
}
