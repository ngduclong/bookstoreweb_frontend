import { Injectable } from '@angular/core';
import { Observable, of } from "rxjs";

/**
 * @author lamhung
 *
 */
export enum LogType {
  Info = 1,
  Warning = 1,
  Error = 2,
  Log = 3
}

@Injectable()
export class LogService {

  constructor() { }

  /**
   * Handle Http operation that failed.
   * Let the app continue.
   *
   * @param operation - name of the operation that failed
   * @param result - optional value to return as the observable result
   */
  public handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      console.error(error);

      this.log(`${operation} failed: ${error.message}`, LogType.Error);

      return of(result as T);
    };
  }

  public log(log: string, type: LogType) {
    switch (type) {
      case LogType.Info:
        console.warn(`[Info]: ${log}`);
        break;
      case LogType.Warning:
        console.warn(`[Warning]: ${log}`);
        break;
      case LogType.Error:
        console.error(`[Error]: ${log}`);
        break;
      default:
        console.log(`[Log]: ${log}`);
    }
  }
}
