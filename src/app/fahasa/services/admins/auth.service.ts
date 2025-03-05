import { Injectable } from '@angular/core';
import { take } from 'rxjs/operators';
import { Router } from '@angular/router';
import { RequestService } from '../requests/request.service'

import { CacheService } from '@commons/CacheService';
import { UtilService } from '@commons/UtilService';
import { UserModel } from '@models/admins/user';
import { PasswordModel } from '@models/admins/password';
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
    private router: Router,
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
      if (data.roles[0].isShowAutoTv)
        data.homePage = `/admins/client/${data.roles[0].code}`;
      else
        data.homePage = `/admins/fhubtv/${data.roles[0].code}`;
    } else if (data.isAdmin) {
      data.homePage = `/admins/client/`;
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
      return (item?.isShowAutoTv ?? false) && (item.isClientEditer ?? false);

    return false;
  }

  async isClientGroupEditer(centerCode: string = '') {
    const user = await this.getUser() as UserModel;
    if (user.isAdmin)
      return true;

    const item = user.roles?.find(x => x.code === centerCode)
    if (item)
      return (item?.isShowAutoTv ?? false) && (item.isClientGroupEditer ?? false);

    return false;
  }

  async isVideoEditer(centerCode: string = '') {
    const user = await this.getUser() as UserModel;
    if (user.isAdmin)
      return true;

    const item = user.roles?.find(x => x.code === centerCode)
    if (item)
      return (item?.isShowAutoTv ?? false) && (item.isVideoEditer ?? false);

    return false;
  }

  async isFhubTvEditer(centerCode: string = '') {
    const user = await this.getUser() as UserModel;
    if (user.isAdmin)
      return true;

    const item = user.roles?.find(x => x.code === centerCode)
    if (item) { }
    return (item?.isShowFhubTv ?? false) && (item?.isFhubTvEditer ?? false);

    return false;
  }

  async getProfile() {
    this.layoutService.showLoading();
    let rs;

    try {
      return await this.requestService.patch(`profile/me`, {}).pipe(take(1)).toPromise().then(async res => {
        this.layoutService.hideLoading();

        if (res.success) {
          await this.setUser(res.result);
          this.router.navigate([`/admins/`]);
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

  async changePassword(item: PasswordModel) {
    this.layoutService.showLoading();
    let rs;

    try {
      const user = await this.getUser() as UserModel;

      return await this.requestService.patch(`profile/password-update/${user?.id}`, item).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success)
          return;

        return res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }
  // ---------------------------------------------------------
}