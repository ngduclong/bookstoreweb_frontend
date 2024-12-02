import { Injectable } from '@angular/core';
import { InputModel, SelectItemModel } from '@models/component';
import { ReloadType } from '@models/enum';
import { store } from '@commons/GlobalService';
import { environment } from '@env/environment';

/**
 * @author lamhung
 *
 */
@Injectable()
export class CacheService {

  constructor() { }

  // ---------------------- CACHE IN LocalStorage ----------------------

  public set(key: string, data: any, isNeedVersion: boolean = true): void {
    localStorage.setItem(`${(isNeedVersion ? environment.cacheVersion : store.EMPTY)}_${key}`, data);
  }

  public get(key: string, isNeedVersion: boolean = true): any {
    return localStorage.getItem(`${(isNeedVersion ? environment.cacheVersion : store.EMPTY)}_${key}`);
  }

  public remove(key: string, isNeedVersion: boolean = true): void {
    localStorage.removeItem(`${(isNeedVersion ? environment.cacheVersion : store.EMPTY)}_${key}`);
  }

  public setModel(model: any, isNeedVersion: boolean = true): void {
    if (model.id) {

      this.set(model.id, JSON.stringify(model), isNeedVersion);
    }
  }

  public getModel(model: any, ref = true, isNeedVersion: boolean = true): any {
    if (model.id) {
      if (this.get(model.id, isNeedVersion)) {
        switch (model.typeCache) {
          case ReloadType.select:
            const s = JSON.parse(this.get(model.id, isNeedVersion) ?? store.EMPTY) as SelectItemModel;
            if (!ref) {
              return s;
            } else {
              (model as SelectItemModel).name = s.name;
              (model as SelectItemModel).value = s.value;
              (model as SelectItemModel).code = s.code;
              (model as SelectItemModel).parent_code = s.parent_code;
            }
            break;
          default:
            const i = JSON.parse(this.get(model.id, isNeedVersion) ?? store.EMPTY) as InputModel;
            (model as InputModel).value = i.value;
            (model as InputModel).number = i.number;
            (model as InputModel).required = i.required;

            if (i.previousValue) {
              (model as InputModel).previousValue = i.previousValue;
            }
        }
      }
    }
    return model;
  }

  public setObject(key: string, data: any, isNeedVersion: boolean = true): void {
    this.set(key, JSON.stringify(data), isNeedVersion);
  }

  public getObject(key: string, isNeedVersion: boolean = true): any {
    try {
      return JSON.parse(this.get(key, isNeedVersion));
    } catch (error) { }

    return null;
  }

  // ---------------------- CACHE IN SESSION ----------------------

  public setSession(key: string, data: any, isNeedVersion: boolean = true): void {
    sessionStorage.setItem(`${(isNeedVersion ? environment.cacheVersion : store.EMPTY)}_${key}`, data);
  }

  public getSession(key: string, isNeedVersion: boolean = true): any {
    return sessionStorage.getItem(`${(isNeedVersion ? environment.cacheVersion : store.EMPTY)}_${key}`);
  }

  public removeSession(key: string, isNeedVersion: boolean = true): void {
    sessionStorage.removeItem(`${(isNeedVersion ? environment.cacheVersion : store.EMPTY)}_${key}`);
  }


  public setSessionModel(model: any, isNeedVersion: boolean = true): void {
    if (model.id) {

      this.setSession(model.id, JSON.stringify(model), isNeedVersion);
    }
  }

  public getSessionModel(model: any, ref = true, isNeedVersion: boolean = true): any {
    if (model.id) {
      if (this.getSession(model.id, isNeedVersion)) {
        switch (model.typeCache) {
          case ReloadType.select:
            const s = JSON.parse(this.getSession(model.id, isNeedVersion) ?? store.EMPTY) as SelectItemModel;
            if (!ref) {
              return s;
            } else {
              (model as SelectItemModel).name = s.name;
              (model as SelectItemModel).value = s.value;
              (model as SelectItemModel).code = s.code;
              (model as SelectItemModel).parent_code = s.parent_code;
            }
            break;
          default:
            const i = JSON.parse(this.getSession(model.id, isNeedVersion) ?? store.EMPTY) as InputModel;
            (model as InputModel).value = i.value;
            (model as InputModel).number = i.number;
            (model as InputModel).required = i.required;

            if (i.previousValue) {
              (model as InputModel).previousValue = i.previousValue;
            }
        }
      }
    }
    return model;
  }


  // ---------------------- CACHE IN COOKIE ----------------------

  public setCookie(key: string, value: string, days: number = environment.cookieExpiredDays): void {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000)); // Convert days to milliseconds
    const expires = `expires=${d.toUTCString()}`;
    document.cookie = `${key}=${value}; ${expires}; path=/`;
  }

  public getCookie(key: string): string | null {
    const keyEQ = `${key}=`;
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1);
      if (c.indexOf(keyEQ) === 0) return c.substring(keyEQ.length);
    }
    return null;
  }

  public removeCookie(key: string): void {
    document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}
