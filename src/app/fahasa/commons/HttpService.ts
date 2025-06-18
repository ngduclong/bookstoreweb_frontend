import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, map, timeout, tap, retry, catchError } from "rxjs";

/**
 * @author lamhung
 *
 */
@Injectable()
export class HttpService {

	exludeParams = ['created', 'updated', 'createdBy', 'updatedBy', 'keyword'];

	constructor(
		private httpClient: HttpClient,
	) { }

	public get<T>(url: string, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.get<any>(url, options).pipe(
			retry(3),
			timeout({ first: 10000 }),
			tap(res => {
				return res;
			})
		);
	}

	public put<T>(url: string, body: any, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.put<T>(url, body, options).pipe(
			timeout({ first: 10000 }),
			map(res => {
				return res;
			})
		);
	}

	public post<T>(url: string, body: any, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.post<T>(url, body, options).pipe(
			timeout({ first: 10000 }),
			map(res => {
				return res;
			})
		);
	}

	public patch<T>(url: string, body: any, options?: {
		headers?: HttpHeaders | { [header: string]: string | string[] };
		observe?: 'body';
		params?: HttpParams | { [param: string]: string | string[] };
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		if (typeof body['file'] == 'undefined') {
			return this.httpClient.patch<T>(url, body, options).pipe(
				timeout({ first: 10000 }),
				map(res => {
					return res;
				})
			);
		}

		const formData = new FormData();

		// Append other fields from body
		for (const key in body) {
			if (body.hasOwnProperty(key)) {
				if (!this.exludeParams.includes(key) && typeof body[key] != 'undefined') {
					formData.append(key, body[key]);
				}
			}
		}

		return this.httpClient.patch<T>(url, formData).pipe(
			timeout({ first: 10000 }),
			map(res => {
				return res;
			})
		);
	}

	public delete<T>(url: string, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.delete<T>(url, options).pipe(
			timeout({ first: 10000 }),
			map(res => {
				return res;
			})
		);
	}
}
