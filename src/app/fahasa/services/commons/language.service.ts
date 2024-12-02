import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CacheService } from '@commons/CacheService';
import { SelectItemModel } from '@models/component';
import { LanguageType } from '@models/enum';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  languages: SelectItemModel[] = [
    { 'name': 'Việt Nam', 'code': 'VN' },
    { 'name': 'English', 'code': 'UK' }
  ];
  languageSelected: SelectItemModel | undefined = { 'name': 'Việt Nam', 'code': 'VN' };
  language: string = '';

  constructor(private http: HttpClient, private cacheService: CacheService) { }

  // ------------------ Logic Method -------------------------
  async getLanguageFromStore() {
    if (!!this.cacheService.get('language')) {
      this.languageSelected = this.languages.find(x => x.code == (this.cacheService.get('language') ?? 'VN'));
      this.language = this.cacheService.get('language')?.toString() ?? 'VN';
    } else {
      this.languageSelected = this.languages.find(x => x.code == 'VN');
      this.language = this.languageSelected?.code ?? 'VN';
      this.cacheService.set('language', this.language);
    }
    await this.getLanguages('');
  }
  updateLanguage() {
    this.language = this.languageSelected?.code ?? 'VN';
    this.cacheService.set('language', this.language);
    window.location.reload();
  }

  async translate(value: string, objects: string[] = []): Promise<string> {
    return await this.translateType(LanguageType.default, value, objects);
  }

  async translateType(fileName: string = LanguageType.default, value: string, objects: string[] = []): Promise<string> {
    let rs = '';

    const language = await this.getLanguages(value, fileName);

    if (!!language) {
      value = language;
    }

    rs = this.replaceLanguage(value, objects);

    return rs;
  }

  replaceLanguage(language: string, objects: string[]): string {
    let i = 0;
    for (const value of objects) {
      language = language.replace('%' + i + '%', value);
      i++;
    }
    return language;
  }
  // ---------------------------------------------------------

  // ------------------ Get in local json file -------------------------
  async getLanguages(value: string, fileName: string = LanguageType.default) {
    let rs = this.cacheService.getSession('lang_' + fileName);
    if (rs) {
      rs = JSON.parse(rs) as any;
      return rs[value];
    }
    try {
      await this.http.get<any>('assets/data/vi_vn/' + fileName + '.json').toPromise().then(res => {
        rs = res as any;
        this.cacheService.setSession('lang_' + fileName, JSON.stringify(rs || {}));
      });
    } catch (ex) { }

    if (rs)
      return rs[value];

    return null;
  }
  // ---------------------------------------------------------
}