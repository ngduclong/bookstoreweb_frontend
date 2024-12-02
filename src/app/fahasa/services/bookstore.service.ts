import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

import { environment } from "@env/environment";
import { HttpService } from "@commons/HttpService";
import { CacheService } from '@commons/CacheService';
import { UtilService } from '@commons/UtilService';
import { LayoutService, store } from '@commons/GlobalService';
import { BookstoreModel } from '@models/admins/bookstore';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class BookstoreService {

  constructor(
    private cacheService: CacheService,
    private httpService: HttpService,
    private utilService: UtilService,
    private layoutService: LayoutService,
  ) { }

  // ------------------ Logic Method -------------------------

  async getBookstoreList() {
    let key = 'BookstoreList';

    let rs = this.cacheService.getSession(key);
    if (rs) {
      return JSON.parse(rs) as BookstoreModel;
    }
    this.layoutService.showLoading();

    try {
      await this.getBookstoreFromAPI().pipe(take(1)).toPromise().then(res => {
        const resultJson = this.utilService.parseJson(res.data) as BookstoreModel;
        rs = this.utilService.parseBookstore(resultJson ?? (res.data as BookstoreModel));
        if (rs)
          this.cacheService.setSession(key, JSON.stringify(rs));
      });
    } catch (ex) {
      this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  // ---------------------------------------------------------

  // ------------------ Get in API Server -------------------------

  getBookstoreFromAPI(): Observable<any> {
    const url = environment.apiFhubUrl + '/automation/productInfo/getBookstores';
    return this.httpService.post<any>(`${url}`, {});
  }
  // ---------------------------------------------------------

  // ------------------ Common -------------------------
  setBookstore(bsCode: string) {
    this.cacheService.setCookie('bsCode', bsCode);
  }

  getBookstore() {
    return this.cacheService.getCookie('bsCode') || store.EMPTY;
  }

  removeBookstore() {
    this.cacheService.removeCookie('bsCode');
  }

  isBookstoreAvailable(): boolean {
    return this.getBookstore() != store.EMPTY;
  }

  // ---------------------------------------------------------
}