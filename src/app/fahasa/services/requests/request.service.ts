import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from "@env/environment";
import { HttpService } from "@commons/HttpService";
import { PaginationModel } from '@models/component';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class RequestService {

  constructor(
    private httpService: HttpService,
  ) { }

  // ------------------ Logic Method -------------------------

  // read(entity: string, id: string): Observable<any> {
  //   const url = `${environment.apiUrl}/${entity}/read/${id}`;
  //   return this.httpService.post<any>(`${url}`, {});
  // }

  getList(entity: string, pagination: PaginationModel, searchStr: string = '', fields: string = '', centerCode: string = 'all'): Observable<any> {
    if (!centerCode)
      centerCode = 'all';

    const url = `${environment.apiUrl}/${entity}/list/${centerCode}`;
    let body: any = {};

    if (searchStr && fields) {
      body.q = searchStr;
      body.fields = fields;
    }

    if (pagination) {
      body.page = pagination.page;
      body.items = pagination.rows;
      body.sortBy = pagination.sortBy;
      body.sortValue = pagination.order;
    }

    return this.httpService.post<any>(`${url}`, body);
  }

  getListAll(entity: string, body: any = {}, centerCode: string = 'all'): Observable<any> {
    if (!centerCode)
      centerCode = 'all';

    const url = `${environment.apiUrl}/${entity}/listAll/${centerCode}`;
    return this.httpService.post<any>(`${url}`, body);
  }

  // getSummary(entity: string, body: any = {}): Observable<any> {
  //   const url = `${environment.apiUrl}/${entity}/summary`;

  //   return this.httpService.post<any>(`${url}`, body);
  // }

  // search(entity: string, params: any = {}): Observable<any> {
  //   const url = `${environment.apiUrl}/${entity}/search`;
  //   let body: any = {};

  //   return this.httpService.post<any>(`${url}`, body);
  // }

  create(entity: string, item: any, centerCode = 'all'): Observable<any> {
    if (!centerCode)
      centerCode = 'all';

    const url = `${environment.apiUrl}/${entity}/create/${centerCode}`;
    return this.httpService.patch<any>(`${url}`, item);
  }

  update(entity: string, item: any, centerCode = 'all'): Observable<any> {
    if (!centerCode)
      centerCode = 'all';

    const url = `${environment.apiUrl}/${entity}/update/${centerCode}/${item.id}`;
    return this.httpService.patch<any>(`${url}`, item);
  }

  action(entity: string, items: any[], centerCode = 'all', actionName: string): Observable<any> {
    if (!centerCode)
      centerCode = 'all';

    const url = `${environment.apiUrl}/${entity}/action/${centerCode}`;
    let body: any = {
      action: actionName,
      ids: items.map(item => item.id).join(',')
    };
    return this.httpService.post<any>(`${url}`, body);
  }

  delete(entity: string, items: any[], centerCode = 'all'): Observable<any> {
    if (!centerCode)
      centerCode = 'all';

    const url = `${environment.apiUrl}/${entity}/delete/${centerCode}`;
    let options: any = {};
    options.responseType = 'json';
    options.withCredentials = true;
    options.params = {
      ids: items.map(item => item.id).join(',')
    };
    return this.httpService.delete<any>(`${url}`, options);
  }
  // ---------------------------------------------------------

  post(entity: string, body: any, isEntity = true): Observable<any> {
    const url = isEntity ? `${environment.apiUrl}/${entity}` : entity;
    return this.httpService.post<any>(`${url}`, body);
  }

  get(entity: string, params: any, isEntity = true): Observable<any> {
    const url = isEntity ? `${environment.apiUrl}/${entity}` : entity;
    let options: any = {};
    options.responseType = 'json';
    options.withCredentials = true;
    options.params = params;

    return this.httpService.get<any>(`${url}`, options);
  }

  patch(entity: string, params: any, isEntity = true): Observable<any> {
    const url = isEntity ? `${environment.apiUrl}/${entity}` : entity;
    return this.httpService.patch<any>(`${url}`, params);
  }
  // ---------------------------------------------------------
}