import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { Observable } from "rxjs";
import { LayoutService } from './GlobalService';
import { environment } from '@env/environment';

/**
 * @author lamhung
 *
 */
@Injectable()
export class CustomInterceptor implements HttpInterceptor {

	constructor(private layoutService: LayoutService,
	) {
	}

	intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
		const ipAddress = this.layoutService.ipAddress;
		const modifiedRequest = request.clone({
			setHeaders: {
				'Authorization': environment.apiKey,
				'ipClient': ipAddress,
			},
		});
		return next.handle(modifiedRequest);
	}
}