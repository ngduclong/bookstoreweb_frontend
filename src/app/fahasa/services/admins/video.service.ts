import { Injectable } from '@angular/core';
import { take } from 'rxjs/operators';
import { environment } from '@env/environment';
import { RequestService } from '../requests/request.service'
import { UtilService } from '@commons/UtilService';
import { LayoutService } from '@commons/GlobalService';
import { VideoModel as model } from '@models/admins/video';
import { PaginationModel } from '@models/component';
import { store } from '@commons/GlobalService';
import { CacheService } from '@commons/CacheService';
import { HttpClient } from '@angular/common/http';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class VideoService {
  entity: string = 'app/video';
  searchFields: string = 'expiredDate, status, centerInfo.keywordShort, bookstoreInfo.keywordShort, createdByInfo.keywordShort, updatedByInfo.keywordShort, clientGroupInfo.keywordShort, clientGroup_clientInfo.keywordShort, clientInfo.keywordShort, keyword';

  constructor(
    private utilService: UtilService,
    private layoutService: LayoutService,
    private requestService: RequestService,
    private http: HttpClient,
    private cacheService: CacheService,
  ) { }

  // ------------------ Logic Method -------------------------
  async create(item: model, centerCode: string) {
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

  async getPlayListFhub() {
    let rs: any[] = [];

    try {
      const url = environment.proxyApiFhubAdvUrl + '/getMediaAdvertisedForTv';

      await this.requestService.post(url, {}, false).pipe(take(1)).toPromise().then(res => {

        if (res.success) {
          rs = res.data.activeMediaAWS;
          return;
        }

      });

    } catch (ex) {
      await this.utilService.getErrorMessageResponse(ex);
    }

    return rs;
  }

  async getPlayList(bsCode: string, clientCode: string = '', clientGroupCode: string = '', isShowDesc = false, centerCode = '') {
    let rs: model[] = [];

    try {
      let body = {
        centerCode: centerCode,
        clientCode: clientCode,
        clientGroupCode: clientGroupCode,
        isShowDesc: isShowDesc
      };
      await this.requestService.post(`client/playlist/${bsCode}`, body).pipe(take(1)).toPromise().then(res => {

        if (res.success) {
          rs = res.result as model[];
          return;
        }

      });

    } catch (ex) {
      await this.utilService.getErrorMessageResponse(ex);
    }

    return rs;
  }

  // ------------------ Logic Method -------------------------
  async getPlaylistDefault(key: string = store.PLAYLIST_DEFAULT) {
    if (!key) {
      key = store.PLAYLIST_DEFAULT;
    }

    let rs = await this.getPlaylistFromJson(key);

    if (!rs && key != store.PLAYLIST_DEFAULT) {
      rs = await this.getPlaylistFromJson(store.PLAYLIST_DEFAULT);
    }

    return rs;
  }

  // ---------------------------------------------------------

  // ------------------ Get in local json file -------------------------
  async getPlaylistFromJson(key: string) {
    let rs = this.cacheService.getSession('Playlist');
    if (rs) {
      rs = JSON.parse(rs) as model[];
      return rs[key];
    }

    try {
      await this.http.get<any>('assets/data/playlists.json').toPromise().then(res => {
        rs = res as model[];
        if (rs[key]) {
          for (let item of rs[key]) {
            item.volume = store.VIDEO_VOLUME_DEFAULT;
          }
        }
        this.cacheService.setSession('Playlist', JSON.stringify(rs || store.EMPTY));
      });
    } catch (error) { }

    if (rs)
      return rs[key];

    return [];
  }
  // ---------------------------------------------------------
}