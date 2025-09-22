import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Subject } from 'rxjs';
import { UserModel } from '@models/admins/user';
import { MessageService } from 'primeng/api';
import { LanguageService } from '@services/commons/language.service';
import { CacheService } from '@commons/CacheService';
import { severityType } from '@models/enum';


/**
 * @author lamhung
 *
 */
export const store = {
    COUNTRY: 'VN',
    EMPTY: '',
    MIN: 0,
    MAX: 999999999999999,

    MAX_NUMBER_LENGTH: 15,
    MAX_STRING_LENGTH: 100,

    URL_MAX_LENGTH: 200,
    USERNAME_MAX_LENGTH: 100,
    PASSWORD_MIN_LENGTH: 6,
    PASSWORD_MAX_LENGTH: 100,

    MIN_SCALE: 50,
    MAX_SCALE: 200,
    MAX_SCALE_LENGTH: 3,
    MAX_SCALE_DEFAULT: 100,

    MAX_PERCENT: 100,
    PERCENT_DEFAULT: 10,

    VIDEO_VOLUME_DEFAULT: 2,
    BEEP_VOLUME_DEFAULT: 50,

    TIME_TO_CLOSE_POPUP: environment.timeToClosePopup || 5,
    TIME_TO_CLOSE_SEARCH_BOX: environment.timeToCloseSearchBox || 10,
    TIME_SLIENT_TO_PLAY_CLIP: environment.timeSlientToPlayClip || 30,
    RELOAD_PLAYLIST_TIME: environment.reloadPlayListTime || 60,
    MAX_TRY_NEXT_PLAY: 5,

    MAX_TIMER: 6000,
    CODE_DEFAULT: 'DEFAULT',
    PLAYLIST_DEFAULT: 'default',

    DATE_FORMAT: 'DD/MM/YYYY',
    DATETIME_FORMAT: 'DD/MM/YYYY hh:ss',
    MIN_DATE: new Date('2024-11-01'),

    MAX_FILE_VIDEO_SIZE: 1000000000,
    MAX_ROW_DEFAULT: 10,
    ALLOWP_REFIX_URLS: ['https://fhub-media.hn.ss.bfcplatform.vn', 'https://35115.oss.swiftserve.com'],

    TYPES: [
        { name: 'String', code: 'String', filter: 'String', accept: '' },
        { name: 'TimeRange', code: 'TimeRange', filter: 'TimeRange', accept: '' },
        { name: 'Version', code: 'Version', filter: 'Version', accept: '' },
        { name: 'File', code: 'File', filter: 'File', accept: '.zip,.apk' },
    ],

    Megabyte: 1024 * 1024,
    MAX_UPLOAD_FILE_SIZE: 30 * 1024 * 1024,

};

export const MessageDefault = {
    reponseError: "Can't connect to server, please try again.",
    tokenInvalid: "TOKEN_INVALID",
}

export interface AppConfig {
    inputStyle: string;
    colorScheme: string;
    theme: string;
    ripple: boolean;
    menuMode: string;
    scale: number;
}

interface LayoutState {
    staticMenuDesktopInactive: boolean;
    overlayMenuActive: boolean;
    profileSidebarVisible: boolean;
    configSidebarVisible: boolean;
    staticMenuMobileActive: boolean;
    menuHoverActive: boolean;
}

@Injectable({
    providedIn: 'root',
})
export class LayoutService {

    icons: any = {
        "Dashboard": "pi-home",
        "Center": "pi-building-columns",
        "Bookstore": "pi-shop",
        "Client": "pi-desktop",
        "Client Group": "pi-sitemap",
        "Video": "pi-youtube",
        "FhubTv": "pi-android",
        "User": "pi-user",
        "Role": "pi-users",
        "Log": "pi-history",
        "Setting": "pi-cog",
    };
    isLoading: boolean = false;
    isShowSkeleton: boolean = false;
    isLoginSSO = environment.isLoginSSO ? true : false;
    faviconUrl = environment.isFabico ? environment.baseHref + 'assets/layout/images/fabico/favicon.ico' : environment.baseHref + 'assets/layout/images/fahasa/favicon.ico';
    logoUrl = environment.isFabico ? environment.baseHref + 'assets/layout/images/fabico/logo.png' : environment.baseHref + 'assets/layout/images/fahasa/logo.png';

    private overlayOpen = new Subject<any>();
    overlayOpen$ = this.overlayOpen.asObservable();

    ipAddress = '';

    loadingConfig = {
        animationType: 'fading-circle',
        primaryColour: '#3B82F6',
        secondaryColour: '#3B82F6',
        tertiaryColour: '#3B82F6',
        backdropBorderRadius: '3px',
    };

    config: AppConfig = {
        ripple: true,
        inputStyle: 'outlined',
        menuMode: 'static',
        colorScheme: 'light', // dark
        theme: 'fahasa',
        scale: 14,
    };

    state: LayoutState = {
        staticMenuDesktopInactive: false,
        overlayMenuActive: false,
        profileSidebarVisible: false,
        configSidebarVisible: false,
        staticMenuMobileActive: false,
        menuHoverActive: false
    };


    profile?: UserModel;
    rowsOptions = [10, 20, 50, 100];
    currentPage = 1;
    Page = 1;

    NUM_ITEM_SHOW_MORE = 2;

    constructor(
        private messageService: MessageService,
        private cacheService: CacheService,
        private languageService: LanguageService,
    ) { }

    onMenuToggle() {
        if (this.isOverlay()) {
            this.state.overlayMenuActive = !this.state.overlayMenuActive;
            if (this.state.overlayMenuActive) {
                this.overlayOpen.next(null);
            }
        }

        if (this.isDesktop()) {
            this.state.staticMenuDesktopInactive = !this.state.staticMenuDesktopInactive;
            this.cacheService.setSession('staticMenuDesktopInactive', this.state.staticMenuDesktopInactive);
        }
        else {
            this.state.staticMenuMobileActive = !this.state.staticMenuMobileActive;

            if (this.state.staticMenuMobileActive) {
                this.overlayOpen.next(null);
            }
        }
    }

    onOverlaySubmenuOpen() {
        this.overlayOpen.next(null);
    }

    showProfileSidebar() {
        this.state.profileSidebarVisible = !this.state.profileSidebarVisible;
        if (this.state.profileSidebarVisible) {
            this.overlayOpen.next(null);
        }
    }

    isOverlay() {
        return this.config.menuMode === 'overlay';
    }

    isDesktop() {
        return window.innerWidth > 991;
    }

    isMobile() {
        return !this.isDesktop();
    }

    public showLoading() {
        if (!this.isLoading) {
            this.isLoading = true;
        }
    }

    public hideLoading() {
        this.isLoading = false;
    }

    public showSkeleton() {
        if (!this.isShowSkeleton) {
            this.isShowSkeleton = true;
        }
    }

    public hideSkeleton() {
        this.isShowSkeleton = false;
    }

    public addMessege(data: any) {
        this.messageService.add(data);
    }

    async showErrorMessage(msg: string) {

        let data = {
            severity: severityType.Error,
            summary: (await this.languageService.translate('Notification')),
            detail: (await this.languageService.translate(msg)), life: 3000
        };
        this.messageService.add(data);
    }

    async showMessegeAdded() {
        let data = {
            severity: severityType.Success,
            summary: (await this.languageService.translate('Notification')),
            detail: (await this.languageService.translate('Add completed')),
            life: 3000
        };

        this.messageService.add(data);
    }

    async showMessegeUpdated() {
        let data = {
            severity: severityType.Success,
            summary: (await this.languageService.translate('Notification')),
            detail: (await this.languageService.translate('Update completed')),
            life: 3000
        };

        this.messageService.add(data);
    }

    async showMessegeDeleted() {
        let data = {
            severity: severityType.Success,
            summary: (await this.languageService.translate('Notification')),
            detail: (await this.languageService.translate('Delete completed')),
            life: 3000
        };

        this.messageService.add(data);
    }

    async showMessege(msg: string) {
        let data = {
            severity: severityType.Success,
            summary: (await this.languageService.translate('Notification')),
            detail: msg,
            life: 3000
        };

        this.messageService.add(data);
    }

}