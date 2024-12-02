import { Injectable } from '@angular/core';
import { take } from 'rxjs/operators';
import { RequestService } from '../requests/request.service'

import { CacheService } from '@commons/CacheService';
import { UtilService } from '@commons/UtilService';
import { UserModel } from '@models/admins/user';
import { LayoutService, store } from '@commons/GlobalService';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private requestService: RequestService,
    private cacheService: CacheService,
    private utilService: UtilService,
    private layoutService: LayoutService,
  ) { }

  // ------------------ Logic Method -------------------------

  async login(body: any): Promise<string> {
    let rs = '';
    this.layoutService.showLoading();

    try {
      await this.requestService.post(`login`, body).pipe(take(1)).toPromise().then(res => {

        if (res.success) {
          this.setUser(res.result);
          return;
        }

        return res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  async logout(): Promise<string> {
    let rs = '';
    this.layoutService.showLoading();

    try {
      await this.requestService.post(`logout`, {}).pipe(take(1)).toPromise().then(res => {

        if (res.success) {
          this.removeUser();
          return;
        }

        return res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  // ---------------------------------------------------------

  // ------------------ Common -------------------------

  async isLoggedIn(): Promise<boolean> {
    const user = await this.getUser() as UserModel;

    this.layoutService.profile = user;

    return user ? true : false;
  }

  async setUser(data: UserModel) {
    if (data.roles?.length) {
      data.homePage = `/admins/client/${data.roles[0].code}`;
    } else if (data.isAdmin) {
      data.homePage = `/admins/center`;
    }

    this.layoutService.profile = data;
    this.cacheService.set('auth', JSON.stringify(data), false);
  }

  async getUser() {
    const user = await this.cacheService.get('auth', false);
    return user ? (JSON.parse(user) as UserModel) : store.EMPTY;
  }

  async removeUser() {
    this.cacheService.remove('auth', false);
  }

  async isClientEditer(centerCode: string = '') {
    const user = await this.getUser() as UserModel;
    if (user.isAdmin)
      return true;

    const item = user.roles?.find(x => x.code === centerCode)
    if (item)
      return item.isClientEditer ?? false;

    return false;
  }

  async isClientGroupEditer(centerCode: string = '') {
    const user = await this.getUser() as UserModel;
    if (user.isAdmin)
      return true;

    const item = user.roles?.find(x => x.code === centerCode)
    if (item)
      return item.isClientGroupEditer ?? false;

    return false;
  }

  async isVideoEditer(centerCode: string = '') {
    const user = await this.getUser() as UserModel;
    if (user.isAdmin)
      return true;

    const item = user.roles?.find(x => x.code === centerCode)
    if (item)
      return item.isVideoEditer ?? false;

    return false;
  }

  // ---------------------------------------------------------
}