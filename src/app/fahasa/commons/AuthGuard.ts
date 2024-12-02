import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '@services/admins/auth.service';
import { UserModel } from '@models/admins/user';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(private authService: AuthService, private router: Router) { }

    async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
        const currentPath = state.url;

        if (!(await this.authService.isLoggedIn())) {
            if (currentPath !== '/login') {
                this.router.navigate(['/login']);
            }
            return false;
        }
        return true;
    }
}

@Injectable({
    providedIn: 'root'
})
export class Permission implements CanActivate {

    constructor(private authService: AuthService, private router: Router) { }

    async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
        const path = state.url.split('/');

        if (path.length < 2) {
            return false;
        }

        const user = await this.authService.getUser() as UserModel;

        if (user.isAdmin)
            return true;


        // validate center code
        let isPass = false;

        if (path[3]) {
            const role = user.roles?.find(x => x.code === path[3])
            if (role)
                isPass = true;

        }

        if (!isPass) {
            this.router.navigateByUrl(user.homePage || '/login');
            return false;
        }

        return true;
    }
}
