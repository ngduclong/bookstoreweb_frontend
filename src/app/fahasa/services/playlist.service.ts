import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PlaylistModel } from '@models/playlist';
import { CacheService } from '@commons/CacheService';
import { store } from '@commons/GlobalService';

/**
 * @author lamhung
 *
 */
@Injectable({
  providedIn: 'root'
})
export class PlaylistService {

  PLAYLIST_DEFAULT: string = 'default';

  constructor(private http: HttpClient, private cacheService: CacheService) { }

  // ------------------ Logic Method -------------------------
  async getPlaylist(key: string) {
    if (!key) {
      key = store.PLAYLIST_DEFAULT;
    }

    let rs = await this.getPlaylistFromJson(key);

    if (!rs) {
      rs = await this.getPlaylistFromJson(store.PLAYLIST_DEFAULT);
    }

    return rs;
  }

  // ---------------------------------------------------------

  // ------------------ Get in local json file -------------------------
  async getPlaylistFromJson(key: string) {
    let rs = this.cacheService.getSession('Playlist');
    if (rs) {
      rs = JSON.parse(rs) as PlaylistModel[];
      return rs[key];
    }

    try {
      await this.http.get<any>('assets/data/playlists.json').toPromise().then(res => {
        rs = res as PlaylistModel[];
        this.cacheService.setSession('Playlist', JSON.stringify(rs || store.EMPTY));
      });
    } catch (error) { }

    if (rs)
      rs[key];

    return [];
  }
  // ---------------------------------------------------------
}