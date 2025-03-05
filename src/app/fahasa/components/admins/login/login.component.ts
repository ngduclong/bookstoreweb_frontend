import { Component, OnInit } from '@angular/core';
import { LayoutService, store } from '@commons/GlobalService';
import { Router } from '@angular/router';
import { AuthService } from '@services/admins/auth.service';
import { LanguageService } from '@services/commons/language.service';
import { UtilService } from '@commons/UtilService';
import { CacheService } from '@commons/CacheService';
import { InputModel, ButtonModel, CheckboxModel } from '@models/component';
import { InputFType, LanguageType } from '@models/enum';


/**
 * @author lamhung
 *
 */
@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .p-password input {
            width: 100%;
            padding:1rem;
        }

        :host ::ng-deep .pi-eye{
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }

        :host ::ng-deep .pi-eye-slash{
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `]
})
export class LoginComponent implements OnInit {

    title: string = '';
    txtUsername: InputModel = {};
    txtPassword: InputModel = {};
    btnLogin: ButtonModel = {};
    btnLoginSSO: ButtonModel = {};
    ckRemember: CheckboxModel = {};
    errorMsg: String = '';

    constructor(
        public layoutService: LayoutService,
        private router: Router,
        private authService: AuthService,
        public languageService: LanguageService,
        public utilService: UtilService,
        public cacheService: CacheService,
    ) {
        this.initComponent();
    }

    async ngOnInit() {
        let auth = await this.cacheService.getCookie('auth');
        if (auth) {
            switch (auth) {
                case 'failed':
                    this.errorMsg = await this.languageService.translateType(LanguageType.error, "Login fail, please login try again");
                    break;
                case 'not_permission':
                    this.errorMsg = await this.languageService.translateType(LanguageType.error, "Your SSO account isn't permission access");
                    break;
                case 'locked':
                    this.errorMsg = await this.languageService.translateType(LanguageType.error, "Account has been locked");
                    break;
            }
            if (this.errorMsg)
                this.layoutService.addMessege({
                    severity: 'error',
                    summary: await this.languageService.translate("Notification"),
                    detail: this.errorMsg
                });

            this.cacheService.removeCookie('auth');
            return;
        }

        if (await this.cacheService.getCookie('connect.sid')) {
            this.authService.getProfile();
            return;
        }

        if (await this.authService.isLoggedIn()) {
            await this.authService.removeUser();
            return;
        }
    }

    // ------------------ init -------------------------
    async initComponent() {
        this.txtUsername = {
            id: 'txtUsername',
            label: await this.languageService.translate("Email"),
            placeholder: await this.languageService.translate("Press email"),
            required: true,
            error: '',
            value: '',
            min: store.MIN,
            max: store.MAX,
            maxlength: store.USERNAME_MAX_LENGTH,
            type: InputFType.email,
        }
        this.txtPassword = {
            id: 'txtPassword',
            label: await this.languageService.translate("Password"),
            placeholder: await this.languageService.translate("Press password"),
            required: true,
            error: '',
            value: '',
            min: store.MIN,
            max: store.MAX,
            maxlength: store.PASSWORD_MAX_LENGTH,
            type: InputFType.password,
        }
        this.btnLogin = {
            label: await this.languageService.translate('Login'),
            disabled: false,
            loading: false
        };
        this.btnLoginSSO = {
            label: 'SSO FAHASA',
            disabled: false,
            loading: false
        };
        this.ckRemember = {
            id: 'ckRemember',
            label: await this.languageService.translate('Remember me'),
            value: true,
            type: InputFType.boolean
        }
        this.title = (await this.languageService.translate('Login')) + ' Fahasa';
        this.isInvalid(false);


    }
    // ---------------------------------------------------------

    // ------------------ Event Method -------------------------
    async login() {
        this.btnLogin.loading = true;

        if (!await this.isInvalid()) {
            this.btnLogin.loading = false;
            return;
        }

        let values = {
            "email": this.utilService.parseString(this.txtUsername.value),
            "password": this.utilService.parseString(this.txtPassword.value),
            "remember ": this.ckRemember.value
        };

        const msg = await this.authService.login(values);
        this.btnLogin.loading = false;

        if (msg) {
            this.layoutService.addMessege({
                severity: 'error',
                summary: await this.languageService.translate("Notification"),
                detail: msg
            });
            return;
        }

        if (await this.authService.isLoggedIn()) {
            this.router.navigate(['admins']);
        }
    }

    async loginSSO() {
        window.location.href = '/api/sso/login';
    }

    onEnterPress() {
        this.login();
    }
    // ---------------------------------------------------------

    // ------------------ Common -------------------------
    async isInvalid(isHaveErrorMsg = true): Promise<boolean> {
        let rs = true;
        if (!await this.utilService.validateInput(this.txtUsername, isHaveErrorMsg)) {
            rs = false;
        }

        if (!await this.utilService.validateInput(this.txtPassword, isHaveErrorMsg)) {
            rs = false;
        }

        this.btnLogin.disabled = !rs;
        return rs;
    }

    // ---------------------------------------------------------
}
