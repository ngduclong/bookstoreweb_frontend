import { Injectable } from '@angular/core';
import { take } from 'rxjs/operators';
import { RequestService } from '../requests/request.service'
import { UtilService } from '@commons/UtilService';
import { LayoutService } from '@commons/GlobalService';
import { LogModel as model } from '@models/admins/log';
import { PaginationModel } from '@models/component';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class LogService {
  entity: string = 'admin/log';
  searchFields: string = 'model, before, after, FhubTvInfo.keywordShort, createdByInfo.keywordShort, keyword';

  constructor(
    private utilService: UtilService,
    private layoutService: LayoutService,
    private requestService: RequestService,
  ) { }

  // ------------------ Logic Method -------------------------
  async create(item: model) {
    this.layoutService.showLoading();
    let rs;

    try {
      return await this.requestService.create(this.entity, item).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success)
          if (res.result)
            return res.result;

        return res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  async update(item: model) {
    this.layoutService.showLoading();
    let rs;

    try {
      return await this.requestService.update(this.entity, item).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success)
          if (res.result)
            return res.result;

        return res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  async clean(item: model[]) {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.delete(this.entity, item).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success)
          return;

        rs = res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  async delete(item: model[]) {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.delete(this.entity, item).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success) {
          return;
        }

        rs = res.message;
      });

    } catch (ex) {
      rs = await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  async getList(pagination: PaginationModel, searchStr: string = '') {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.getList(this.entity, pagination, searchStr, this.searchFields).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success) {
          this.utilService.setPagination(pagination, res?.pagination);
          rs = res.result as model[];
          return;
        }

      });

    } catch (ex) {
      await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  async getListAll() {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.getListAll(this.entity).pipe(take(1)).toPromise().then(res => {
        this.layoutService.hideLoading();

        if (res.success) {
          rs = res.result as model[];
          return;
        }

      });

    } catch (ex) {
      await this.utilService.getErrorMessageResponse(ex);
    }

    this.layoutService.hideLoading();
    return rs;
  }

  // ---------------------------------------------------------
}