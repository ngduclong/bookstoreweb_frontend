import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BookstoreService } from '@services/bookstore.service';

/**
 * @author lamhung
 *
 */
@Injectable({
    providedIn: 'root'
})
export class BookstoreAvailable implements CanActivate {

    constructor(private bookstoreService: BookstoreService, private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        const currentPath = state.url;

        if (!this.bookstoreService.isBookstoreAvailable()) {
            if (currentPath !== '/bookstore') {
                this.router.navigate(['/bookstore']);
                return false;
            }
        }
        return true;
    }
}

@Injectable({
    providedIn: 'root'
})
export class BookstorePageChecking implements CanActivate {

    constructor(private bookstoreService: BookstoreService, private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        const currentPath = state.url;

        if (this.bookstoreService.isBookstoreAvailable()) {
            if (currentPath == '/bookstore') {
                this.router.navigate(['/']);
                return false;
            }
        }
        return true;
    }
}
