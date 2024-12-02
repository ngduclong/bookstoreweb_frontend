import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

import { environment } from "@env/environment";
import { HttpService } from "@commons/HttpService";
import { CacheService } from '@commons/CacheService';
import { UtilService } from '@commons/UtilService';
import { LayoutService } from '@commons/GlobalService';
import { ProductModel } from '@models/product';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(
    private cacheService: CacheService,
    private httpService: HttpService,
    private utilService: UtilService,
    private layoutService: LayoutService,
  ) { }

  // ------------------ Logic Method -------------------------
  async getProduct(barcode: string, bsCode: string): Promise<ProductModel> {
    // let key = bsCode + barcode;

    let rs: any;
    // if (rs) {
    //   return JSON.parse(rs) as ProductModel;
    // }
    this.layoutService.showLoading();

    try {
      await this.getProductAPI(barcode, bsCode).pipe(take(1)).toPromise().then(res => {
        const resultJson = this.utilService.parseJson(res.data) as ProductModel;
        rs = this.utilService.parseProduct(resultJson ?? (res.data as ProductModel));
        // if (rs)
        //   this.cacheService.setSession(key, JSON.stringify(rs));
      });
    } catch (ex) {
      this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  // ---------------------------------------------------------

  // ------------------ Get in API Server -------------------------

  getProductAPI(barcode: string, bsCode: string): Observable<any> {
    const url = environment.apiFhubUrl + '/automation/productInfo/getProductInfo';
    const body = {
      'sku': barcode,
      'bsCode': bsCode
    };
    return this.httpService.post<any>(`${url}`, body);
  }

  // ---------------------------------------------------------

  // ------------------ Common -------------------------
  setExportSuccess(link = '') {
    this.cacheService.set('export_success', true);
    this.cacheService.set('invoice_link', link);
  }

  clearExportSuccess() {
    this.cacheService.remove('export_success');
    this.cacheService.remove('invoice_link');
    this.cacheService.remove('Email_Invoice_Exported');
  }

  isExportSuccess(): boolean {
    return this.cacheService.get('export_success') ?? false;
  }

  // ---------------------------------------------------------
}