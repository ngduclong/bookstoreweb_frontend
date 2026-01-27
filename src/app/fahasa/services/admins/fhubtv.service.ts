import { Injectable } from '@angular/core';
import { take } from 'rxjs/operators';
import { RequestService } from '../requests/request.service'
import { UtilService } from '@commons/UtilService';
import { LayoutService } from '@commons/GlobalService';
import { ClientModel as model } from '@models/admins/client';
import { PaginationModel } from '@models/component';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class FhubTvService {
  entity: string = 'app/fhubtv';
  searchFields: string = 'status, displayOrientation, AutoAgentStatus, AutoShutdownStatus, network, uptime, videoSize, videoFiles, bookstoreInfo.keywordShort, centerInfo.keywordShort, createdByInfo.keywordShort, updatedByInfo.keywordShort, keyword';

  constructor(
    private utilService: UtilService,
    private layoutService: LayoutService,
    private requestService: RequestService,
  ) { }

  // ------------------ Logic Method -------------------------
  async create(item: model, centerCode: string = 'all') {
    this.layoutService.showLoading();
    let rs;

    try {
      return await this.requestService.create(this.entity, item, centerCode).pipe(take(1)).toPromise().then(res => {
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

  async update(item: model, centerCode: string) {
    this.layoutService.showLoading();
    let rs;

    try {
      return await this.requestService.update(this.entity, item, centerCode).pipe(take(1)).toPromise().then(res => {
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

  async delete(item: model[], centerCode: string) {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.delete(this.entity, item, centerCode).pipe(take(1)).toPromise().then(res => {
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

  async checkUpdate(item: model[], centerCode: string, actionName: string) {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.action(this.entity, item, centerCode, actionName).pipe(take(1)).toPromise().then(res => {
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

  async getList(pagination: PaginationModel, searchStr: string = '', centerCode: string = 'all') {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.getList(this.entity, pagination, searchStr, this.searchFields, centerCode).pipe(take(1)).toPromise().then(res => {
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

  async getListAll(centerCode: string = 'all') {
    this.layoutService.showLoading();
    let rs;

    try {
      await this.requestService.getListAll(this.entity, {}, centerCode).pipe(take(1)).toPromise().then(res => {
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