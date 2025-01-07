import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { environment } from '@env/environment';
import { Router, ActivatedRoute } from '@angular/router';
import { LayoutService, store } from '@commons/GlobalService';
import { LanguageService } from '@services/commons/language.service';
import { VideoService } from '@services/admins/video.service';
import { ProductService } from '@services/product.service';
import { UtilService } from '@commons/UtilService';
import { BookstoreService } from '@services/bookstore.service';
import { ProductModel } from '@models/product';
import { InputModel, ButtonModel, DialogModel } from '@models/component';
import { InputFType, severityButtonType } from '@models/enum';
import { interval } from 'rxjs';
import { VideoModel } from '@models/admins/video';

/**
 * @author lamhung
 *
 */
@Component({
    selector: 'app-product',
    templateUrl: './product-info.component.html',
})
export class ProductInfoComponent implements OnInit, AfterViewInit {
    screenWidth: number = 0;
    screenHeight: number = 0;
    videoScreenCountDownPercent: number = 100;
    videoScreenCountDownSecond: number = store.TIME_SLIENT_TO_PLAY_CLIP;

    @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;
    currentVideo: string = '';
    isConvertVideo: boolean = false;
    currentVolume: number = store.VIDEO_VOLUME_DEFAULT;
    currentVideoIndex: number = -1;
    videoPlayingIndex: number = -1;
    isVideoPlaying: boolean = true;
    playlist: VideoModel[] = [];
    playlistDefault: VideoModel[] = [];
    isLoadingPlaylist: boolean = false;
    timeSlient = 0;
    reloadTimer = 0;
    scanTimer = 0;
    scaleVideo = 1;
    videoConvertingPercent = 0;
    videoUrlGetting = '';

    bsCode: string = store.EMPTY;
    clientCode: string = store.CODE_DEFAULT;

    barcodeTitle = '';
    detailTitle = '';
    descriptionTitle = '';
    exclamationDescription = '';
    isHideExclamation = false;

    dialog: DialogModel = { name: 'Notification', display: false, content: '', link: '', link_label: '', link_title: '' };
    dialogSearch: DialogModel = { name: 'Search', display: false, content: '', link: '', link_label: '', link_title: '' };
    btnDialogConfirm: ButtonModel = {};

    isLoadingProduct: boolean = false;
    product: ProductModel = {};
    barcodeBuffer = '';
    timeCloseDialog = -1;
    timeCloseSearchBox = -1;
    timePercentCloseSearchBox = 0;

    audioBeepPath = '/assets/layout/audios/barcode-scanner.mp3';
    isDebug = !environment.production;
    isElectronClient = false;
    electronCommands: string = '';

    imagePlaceHolder = '/assets/layout/images/no-image.jpg';

    @ViewChild('txtSearchElement') txtSearchElement!: ElementRef;
    btnSearch: ButtonModel = {};
    txtSearch: InputModel = { value: '', placeholder: '' };
    virtualKeyboard: ButtonModel = { severity: severityButtonType.Info.toString() };

    private keydownHandler = async (event: KeyboardEvent) => {
        if (event.key == 'Enter') {
            await this.getProduct(this.utilService.parseBarcode(this.barcodeBuffer), true);
            this.barcodeBuffer = '';
        } else {
            if (event.key.length == 1) {
                this.barcodeBuffer += event.key;
            }
        }

        if (event.altKey && event.key === 'q') {
            this.bookstoreService.removeBookstore();
            this.router.navigate(['/bsCode']);
        }
    };

    constructor(
        public layoutService: LayoutService,
        private router: Router,
        private route: ActivatedRoute,
        private bookstoreService: BookstoreService,
        public languageService: LanguageService,
        public utilService: UtilService,
        private productService: ProductService,
        private videoService: VideoService,
    ) {
        this.initComponent();
    }

    // ------------------ init -------------------------

    async initComponent() {
        await this.Valid();

        // this.product = {
        //     sku: '',
        //     name: 'Đúng Việc - Một Góc Nhìn Về Câu Chuyện Khai Minh - Bìa Cứng (Tái Bản 2023)',
        //     image: 'https://cdn0.fahasa.com/media/catalog/product/6/9/6922111463427-qt.jpg',
        //     unit: '',
        //     priceStr: '1000 đ',
        //     priceOldStr: '500 đ',
        //     discountPercentStr: '- 50 %',
        //     productPromotion: {
        //         special_price: 0,
        //         price: 0,
        //         discount: 0
        //     },
        //     productDescription: '<p style=\"text-align: justify;\"><strong>Th&uacute; B&ocirc;ng Ốc S&ecirc;n Cảm X&uacute;c 2 Mặt 25cm</strong></p>\n\n<p style=\"text-align: justify;\">Sản phẩm th&uacute; b&ocirc;ng ốc s&ecirc;n&nbsp;cảm x&uacute;c 2 mặt mới si&ecirc;u hot với đặc điểm dễ nhận biết: lộn mặt l&agrave; thay đổi cảm x&uacute;c.</p>\n\n<p style=\"text-align: justify;\">Sản phẩm được l&agrave;m bằng vải si&ecirc;u mềm mịn. mang lại sự mềm mại v&agrave; mượt m&agrave;.</p>\n\n<p style=\"text-align: justify;\">B&ocirc;ng g&ograve;n nhồi b&ecirc;n trong l&agrave; b&ocirc;ng g&ograve;n trắng loại 1, độ đ&agrave;n hồi tốt.</p>\n\n<p style=\"text-align: justify;\">Sản phẩm c&oacute; thể c&oacute; sự kh&aacute;c biệt về độ to từ 1-2cm so với h&igrave;nh.</p>\n\n<p style=\"text-align: justify;\">Chất liệu chất lượng cao kh&ocirc;ng k&iacute;ch ứng da, ph&ugrave; hợp cho mọi lứa tuổi</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>\n\n<p style=\"text-align: justify;\">Đường may tỉ mỉ, tinh tế, hoạ tiết th&ecirc;u sắc sảo.</p>\n\n<p style=\"text-align: justify;\">Ai chẳng c&oacute; l&uacute;c vui, l&uacute;c buồn, v&agrave; ốc s&ecirc;n&nbsp;b&ocirc;ng cảm x&uacute;c cũng sẽ thay đổi biểu cảm của khu&ocirc;n mặt theo t&acirc;m trạng của bạn.</p>  '
        // };

        this.exclamationDescription = await this.languageService.translate("Product information is being updated");
        this.descriptionTitle = await this.languageService.translate("Product description");
        this.detailTitle = await this.languageService.translate("Product detail");
        this.barcodeTitle = await this.languageService.translate("Product sku");
        this.btnDialogConfirm.label = await this.languageService.translate("Ok");

        this.dialogSearch.title = await this.languageService.translate(`Find Product`);

        this.txtSearch = {
            id: 'txtSearch',
            placeholder: await this.languageService.translate("Press product code"),
            required: true,
            error: '',
            // value: '8935324015732',
            value: '',
            maxlength: 20,
            type: InputFType.text,
            options: [],
        };

        this.btnSearch = {
            label: await this.languageService.translate('Find'),
            severity: severityButtonType.Primary.toString(),
            disabled: true,
        };

        window.addEventListener('keydown', this.keydownHandler);

        try {
            const settings = await window.electronAPI.getElectronSettings().catch();

            this.isElectronClient = true;
            this.isDebug = settings.isDebug;
            this.audioBeepPath = `file://${settings.audioBeepPath}`;

            this.showLog(`audioBeepPath: ${this.audioBeepPath}`);
        } catch (ex) { }

        setInterval(() => { this.timer(); }, 1000);
    }
    // ---------------------------------------------------------

    // ------------------ Event Method -------------------------

    async ngOnInit() {
        this.screenWidth = window.innerWidth;
        this.screenHeight = window.innerHeight;

    }

    async ngAfterViewInit() {
        this.setMuteVideo(false);

        this.loadPlaylist();

        interval(1000).subscribe(() => {
            this.eventTimeListening();
        });
    }

    async onChange(input: InputModel) {
        switch (input.id) {
            case 'txtSearch':
                this.btnSearch.disabled = !this.txtSearch.value ? true : false;
                this.timeCloseSearchBox = store.TIME_TO_CLOSE_SEARCH_BOX;
                this.timePercentCloseSearchBox = 100;

                this.txtSearch.error = '';
                break;
        }
        input.previousValue = input.value;
    }

    onClickDialog(dialog: DialogModel, event: Event): void {
        const target = event.target as HTMLElement;

        if (target.classList.contains('p-component-overlay')) {
            switch (dialog.name) {
                case 'Notification':
                    this.closeDialog();
                    break;
                case 'Search':
                    this.closeSearchDialog();
                    break;
            }
        }
    }

    onScroll(event: Event): void {
        const div = event.target as HTMLElement;

        if (div.scrollHeight - div.scrollTop === div.clientHeight) {
            this.isHideExclamation = true;
        } else {
            this.isHideExclamation = false;
        }

        this.timeSlient = 0;
    }

    onKeyPress(key: string): void {
        if (key === 'delete') {
            if (this.txtSearch.value)
                this.txtSearch.value = this.txtSearch.value.slice(0, -1);
        } else if (this.txtSearch.value.length < (this.txtSearch.maxlength || 20)) {
            this.txtSearch.value += key;
        }

        this.onChange(this.txtSearch);
    }

    // ------------------ Product Method -------------------------

    async search() {
        this.onChange(this.txtSearch);

        if (!await this.utilService.validateInput(this.txtSearch))
            return;

        this.getProduct(this.txtSearch.value, false);
    }

    async clearSearch() {
        this.txtSearch.value = '';
        this.btnSearch.disabled = true;
        this.txtSearchElement.nativeElement.focus();
    }

    async getProduct(barcode: string, isScan: boolean) {
        this.reset();

        // barcode = '9786041135000';

        if (!barcode
            || this.layoutService.isLoading
            || this.isLoadingProduct
            || (this.scanTimer < 1)) {
            return;
        }

        // if (isScan) this.playBeep();

        this.isLoadingProduct = true;
        this.scanTimer = 0;

        let rs: ProductModel = await this.productService.getProduct(this.utilService.parseString(barcode), this.bsCode);

        if (!rs) {
            if (isScan)
                this.showDialog('Không tìm thấy thông tin sản phẩm, vui lòng quét lại mã vạch!');
            else
                this.showDialog('Không tìm thấy thông tin sản phẩm, vui lòng nhập lại mã vạch!');

            this.isLoadingProduct = false;
            return;
        }

        this.product.sku = rs.sku;
        this.product.name = rs.name;
        this.product.image = rs.image;
        this.product.bookstore = rs.bookstore;
        this.product.unit = rs.unit;
        this.product.price = rs.price;
        this.product.priceStr = rs.priceStr;
        this.product.priceOldStr = rs.priceOldStr;
        this.product.discountPercentStr = rs.discountPercentStr;
        this.product.productPromotion = rs.productPromotion;
        this.product.productDescription = rs.productDescription;

        this.closeAllDialog();
        this.stopVideo();
        this.clearSearch();
        this.isLoadingProduct = false;
    }

    onImageError() {
        this.product.image = String(this.imagePlaceHolder);
    }

    showDialog(msg: string) {
        this.timeCloseDialog = store.TIME_TO_CLOSE_POPUP;

        let msgArray = msg.split('|');
        this.dialog.content = msgArray[0];

        if (msgArray[1]) {
            this.dialog.link = msgArray[1];
        }
        this.dialog.display = true;
    }

    closeDialog() {
        this.dialog.display = false;
        this.dialog.content = store.EMPTY;
    }

    closeAllDialog() {
        this.closeDialog();
        this.closeSearchDialog();
    }

    showSearchDialog() {
        this.timeCloseSearchBox = store.TIME_TO_CLOSE_SEARCH_BOX;
        this.timePercentCloseSearchBox = 100;
        this.dialogSearch.display = true;
        this.setVideoStatus();
    }

    closeSearchDialog() {
        this.dialogSearch.display = false;
        this.setVideoStatus();
    }

    // ---------------------------------------------------------

    // ------------------ Video Method -------------------------

    async loadPlaylistDefault(isReload = false) {
        if (!this.playlistDefault.length || isReload) {
            let playlist = await this.videoService.getPlayList(this.bsCode, '', store.CODE_DEFAULT) as any;

            // load backup playlist
            if (!playlist?.length) {
                playlist = await this.videoService.getPlaylistDefault();
            }

            if (playlist?.length) {
                this.playlistDefault = playlist;
                return true;
            }
        }

        return false;
    }

    async loadPlaylist() {
        if (this.isLoadingPlaylist)
            return;

        this.isLoadingPlaylist = true;
        let newPlaylist = await this.videoService.getPlayList(this.bsCode, this.clientCode) as any;
        if (await this.isPlayListChanged(this.playlist, newPlaylist)) {
            await this.setPlaylist(newPlaylist);
        }

        this.isLoadingPlaylist = false;
        this.reloadTimer = 0;
    }

    async setMuteVideo(isMute: boolean) {
        const videoElement = this.videoPlayer?.nativeElement;
        videoElement.muted = isMute;
    }

    async setScaleVideo(value: number) {
        if (value <= store.MIN_SCALE) {
            this.scaleVideo = store.MIN_SCALE / 100;
            return;
        } else if (value >= store.MAX_SCALE) {
            this.scaleVideo = store.MAX_SCALE / 100;
            return;
        }

        this.scaleVideo = value / 100;
    }

    async setVideoStatus() {
        if (!this.isVideoPlaying) {
            await this.pauseVideo(true);
            return;
        }

        if (this.dialogSearch.display) {
            await this.pauseVideo(true);
            return;
        }

        await this.pauseVideo(false);
    }

    async setVolumeVideo(value: number) {
        const videoElement = this.videoPlayer?.nativeElement;

        if (value <= store.MIN) {
            videoElement.volume = store.MIN;
            return;
        } else if (value >= store.MAX_PERCENT) {
            videoElement.volume = store.MAX_PERCENT / 100;
            return;
        }

        videoElement.volume = value / 100;
    }

    async playVideo(tryTime: number = 0, url: string = '') {
        this.resetTime();

        const videoElement = this.videoPlayer?.nativeElement;

        await this.setVolumeVideo(this.currentVolume);

        let isReload = false;
        if (url) {
            const newUrlVideo = await this.getVideoPath(url, this.isConvertVideo);
            if (this.currentVideo != newUrlVideo) {
                this.currentVideo = newUrlVideo;
                isReload = true;
                this.showLog(`-------------------------`);
                this.showLog('play video url = ' + this.currentVideo);
            }
        }

        if (!this.currentVideo) {
            await this.playNextVideo(tryTime++);
            return;
        }

        if (isReload) {
            videoElement.load();
            videoElement.currentTime = 0;
        }

        this.setVideoStatus();
        this.isVideoPlaying = true;
        this.reset();
    }

    async pauseVideo(isPause: boolean) {
        const videoElement = this.videoPlayer?.nativeElement;
        if (isPause) {
            videoElement.pause();
            return;
        }

        try {
            if (videoElement.paused) {
                videoElement.play();
            }
        } catch (ex) { };

        if (videoElement.paused) {
            videoElement.muted = true;
            videoElement.play();
        }
    }

    async stopVideo() {
        this.resetTime(true);
        const videoElement = this.videoPlayer?.nativeElement;

        videoElement.pause();
        this.isVideoPlaying = false;
        this.reset();
    }

    async setPreviousVideo() {
        const oldIndexVideo = (this.currentVideoIndex) % this.playlist.length;

        this.currentVideoIndex = this.videoPlayingIndex = ((oldIndexVideo - 1) < 0) ? (this.playlist.length - 1) : (oldIndexVideo - 1) % this.playlist.length;

        this.showLog(`setPreviousVideo index: ${oldIndexVideo} => ${this.currentVideoIndex}/${this.playlist.length - 1}`);

        if (this.playlist.length) {
            let item = this.playlist[this.currentVideoIndex] as VideoModel;
            if (item) {
                this.currentVolume = (item.volume == 0) ? item.volume : (item.volume || store.VIDEO_VOLUME_DEFAULT);
                this.isConvertVideo = item.isConvert ?? false;
                this.setScaleVideo(item.scale || store.MAX_PERCENT);
            }
        }
    }

    // async setNextVideo() {
    //     const oldIndexVideo = (this.currentVideoIndex) % this.playlist.length;

    //     this.currentVideoIndex = (oldIndexVideo + 1) % this.playlist.length;

    //     this.showLog(`setNextVideo index: ${oldIndexVideo} => ${this.currentVideoIndex}/${this.playlist.length - 1}`);

    //     if (this.playlist.length) {
    //         let item = this.playlist[this.currentVideoIndex] as VideoModel;
    //         if (item) {
    //             this.currentVolume = (item.volume == 0) ? item.volume : (item.volume || store.VIDEO_VOLUME_DEFAULT);
    //             this.isConvertVideo = item.isConvert ?? false;
    //             this.setScaleVideo(item.scale || store.MAX_PERCENT);
    //         }
    //     }
    // }

    async playNextVideo(tryTime = 0, isPlayVideoConverted = false) {
        if (tryTime > store.MAX_TRY_NEXT_PLAY) return;

        this.showLog(`---------playNextVideo-------------`);

        if (this.videoUrlGetting && isPlayVideoConverted) {
            let index = -1;
            for (let i = 0; i < this.playlist.length; i++) {
                const video = this.playlist[i];
                if (video.url == this.videoUrlGetting) {
                    this.currentVideoIndex = index = i;
                    break;
                }
            }
            this.showLog(`index: ${index} - videoUrlGetting: ${this.videoUrlGetting}`);
            this.videoUrlGetting = '';
            if (index == -1)
                return;
        }

        const oldIndexVideo = (this.currentVideoIndex) % this.playlist.length;

        this.currentVideoIndex = this.videoPlayingIndex = (oldIndexVideo + 1) % this.playlist.length;

        this.showLog(`playNextVideo index = ${oldIndexVideo} => ${this.currentVideoIndex}/${this.playlist.length - 1}`);

        if (this.playlist.length) {
            let item = this.playlist[this.currentVideoIndex] as VideoModel;
            if (item) {
                this.currentVolume = (item.volume == 0) ? item.volume : (item.volume || store.VIDEO_VOLUME_DEFAULT);
                this.isConvertVideo = item.isConvert ?? false;
                this.setScaleVideo(item.scale || store.MAX_PERCENT);
                await this.playVideo(tryTime, item.url);
            }
        }
    }

    playBeep() {
        const audio = new Audio();
        audio.src = this.audioBeepPath;
        audio.volume = store.BEEP_VOLUME_DEFAULT / 100;
        audio.load();
        audio.play();
    }

    reset() {
        this.timeSlient = 0;
        this.isHideExclamation = false;
    }

    resetTime(isMax = false) {
        if (isMax) {
            this.videoScreenCountDownSecond = store.TIME_SLIENT_TO_PLAY_CLIP;
            this.videoScreenCountDownPercent = 100;
        } else {
            this.videoScreenCountDownSecond = 0;
            this.videoScreenCountDownPercent = 0;
        }
    }

    async setPlaylist(data: any[]) {
        if (data) {
            this.showLog(`setPlaylist:`);
            data.forEach(x => this.showLog(x));

            this.playlist = data;
            this.currentVideoIndex = this.videoPlayingIndex = -1;

            if (this.isVideoPlaying)
                await this.playNextVideo();
        }
    }

    async isPlayListChanged(oldPlaylist: any[], newPlaylist: any[]) {
        if ((newPlaylist || []).length == 0) {
            if (await this.loadPlaylistDefault(true))
                await this.setPlaylist(this.playlistDefault);

            return false;
        }

        if ((oldPlaylist || []).length != (newPlaylist || []).length) {
            this.showLog(`isPlayListChanged => oldPlaylist: ${oldPlaylist.length} != newPlaylist: ${newPlaylist.length}`);
            return true;
        }

        for (let i = 0; i < oldPlaylist.length; i++) {
            let oldVideo = oldPlaylist[i] as VideoModel;
            let newVideo = newPlaylist[i] as VideoModel;

            if (oldVideo.url != newVideo.url) {
                this.showLog(`isPlayListChanged => oldVideo: ${oldVideo.url} != newVideo: ${newVideo.url}`);
                return true;
            }

            if (oldVideo.volume != newVideo.volume) {
                this.showLog(`isPlayListChanged => oldVideo: ${oldVideo.volume} != newVideo: ${newVideo.volume}`);
                return true;
            }

            if (oldVideo.scale != newVideo.scale) {
                this.showLog(`isPlayListChanged => oldVideo: ${oldVideo.scale} != newVideo: ${newVideo.scale}`);
                return true;
            }
        }

        return false;
    }

    async getVideoPath(url: string, isConvert: boolean) {
        this.showLog(`---------getVideoPath-------------`);
        this.showLog(`url: ${url}`);

        const result = await this.getVideoPathFromElectronAPI(url, isConvert);
        if (result) {
            if (result == 'error') {
                this.showLog(`result url: ${result}`);
                return null;
            }

            this.showLog(`result url: ${result}`);
            return result;
        }

        // try play next video
        if (this.isElectronClient && isConvert) {
            let currentVideoIndex = this.currentVideoIndex;

            this.showLog(`videoUrlGetting: ${this.videoUrlGetting}`);
            if (!this.videoUrlGetting) {
                await this.setPreviousVideo();
                this.videoUrlGetting = url;
            }

            this.showLog(`---------TRY PLAY OTHER VIDEO-------------`);
            for (let i = 0; i < this.playlist.length; i++) {
                const videoIndex = (i + currentVideoIndex) % this.playlist.length;

                if (videoIndex == (currentVideoIndex + 1)) {
                    this.showLog(`- index = ${videoIndex} -> continue`);
                    continue;
                }

                const video = this.playlist[videoIndex];
                const urlVideo = video.url || '';
                const isConvertVideo = video.isConvert ?? false;

                this.showLog(`- index = ${videoIndex} -> isConvertVideo = ${isConvertVideo} -> url = ${urlVideo}`);

                const resultNext = await this.getVideoPathFromElectronAPI(urlVideo, isConvertVideo);
                this.showLog(`- resultNext url = ${resultNext}`);

                if (resultNext && resultNext != 'error') {
                    this.showLog(`---------END TO TRY-------------`);
                    this.videoPlayingIndex = videoIndex;
                    return resultNext;
                }
            }

            // using video default
            const resultDefault = await this.getVideoDefault();
            if (resultDefault) {
                this.showLog(`---------PLAY DEFAULT VIDEO-------------`);
                this.videoPlayingIndex = 0;
                return resultDefault;
            }

            return url;
        }

        return url;
    }

    async getVideoPathFromElectronAPI(url: string, isConvert: boolean) {
        try {
            const result = await window.electronAPI.videoStreaming(url).catch();
            if (result) {
                if (result == 'error')
                    return result;

                return `file://${result}`;
            }

            if (!isConvert)
                return url;

        } catch (error) { }
        return null;
    }

    async getVideoDefault(isConvert = false) {
        await this.loadPlaylistDefault();

        if (this.playlistDefault.length) {
            for (let i = 0; i < this.playlistDefault.length; i++) {
                const video = this.playlistDefault[i];

                if (!isConvert && video.isConvert)
                    continue;

                await this.setScaleVideo(video.scale || store.MAX_SCALE_DEFAULT);
                this.isConvertVideo = video.isConvert ?? false;
                return video.url || '';
            }
        }

        // try using global playlist
        const playlistDefault = await this.videoService.getPlaylistDefault();
        if (playlistDefault.length) {
            await this.setScaleVideo(playlistDefault[0].scale || store.MAX_SCALE_DEFAULT);
            this.isConvertVideo = playlistDefault[0].isConvert ?? false;
            return playlistDefault[0].url || '';
        }

        return null;
    }

    async getVideoConvertingPercent() {
        try {
            const result = await window.electronAPI.getVideoConvertingPercent().catch();

            if (this.videoConvertingPercent == 0 && result == 0) return;

            if (this.videoConvertingPercent > 0 && result == 0 && this.videoUrlGetting)
                await this.playNextVideo(0, true);

            this.videoConvertingPercent = result ? result : 0;

            return;
        } catch (error) { }

        this.videoConvertingPercent = 0;
    }

    async getCommandfromElectron() {
        try {
            const result = await window.electronAPI.getCommand().catch();

            if (result) {
                const rsString = JSON.stringify(result);

                if (this.electronCommands != rsString)
                    this.electronCommands = rsString;
            }

            if (typeof result?.muted == 'boolean') {
                const videoElement = this.videoPlayer?.nativeElement;

                if (videoElement.muted != result.muted)
                    videoElement.muted = result.muted;
            }
        } catch (error) { }
    }
    // ---------------------------------------------------------

    // ------------------ Common Method -------------------------

    async Valid() {
        this.bsCode = this.bookstoreService.getBookstore();

        this.route.paramMap.subscribe(params => {
            if (params.has('bsCode')) {
                let bsCode = params.get('bsCode') || store.EMPTY;
                if (this.utilService.parseString(bsCode)) {
                    this.bookstoreService.setBookstore(this.utilService.parseString(bsCode));
                    this.bsCode = this.utilService.parseString(bsCode);
                }
            }
            if (params.has('clientCode')) {
                let clientCode = params.get('clientCode') || store.EMPTY;
                if (this.utilService.parseString(clientCode)) {
                    this.clientCode = this.utilService.parseString(clientCode);
                }
            }
        });

        if (!this.bsCode) {
            this.router.navigate(['/bsCode']);
            return;
        }
    }

    eventTimeListening() {
        // tăng thời gian người dùng không hành động
        if (this.timeSlient < store.MAX_TIMER) {
            this.timeSlient++;
            this.reloadTimer++;
        }

        // Tự đóng dialog khi quá thời gian
        if (this.dialog.display) {
            this.timeCloseDialog--;

            if (this.timeCloseDialog < 0)
                this.closeDialog();
        }

        if (this.dialogSearch.display) {
            this.timeCloseSearchBox--;
            this.timePercentCloseSearchBox = Math.round((this.timeCloseSearchBox / store.TIME_TO_CLOSE_SEARCH_BOX) * 100);

            if (this.timeCloseSearchBox < 0)
                this.closeSearchDialog();
        }


        // Tự play video khi quá thời gian im lặng
        if (!this.isVideoPlaying) {
            if (this.timeSlient > store.TIME_SLIENT_TO_PLAY_CLIP) {
                this.playVideo();
            } else {
                this.videoScreenCountDownSecond = store.TIME_SLIENT_TO_PLAY_CLIP - this.timeSlient;
                this.videoScreenCountDownPercent = Math.round((this.videoScreenCountDownSecond / store.TIME_SLIENT_TO_PLAY_CLIP) * 100);
            }
        } else {
            this.setVideoStatus();
            if (this.reloadTimer > store.RELOAD_PLAYLIST_TIME)
                this.loadPlaylist();
        }

        if (this.isElectronClient) {
            this.getVideoConvertingPercent();
            this.getCommandfromElectron();
        }
    }


    timer() {
        if (this.scanTimer > 999)
            return;

        this.scanTimer++;
    }

    showLog(text: string) {
        if (this.isDebug)
            console.log(text);
    }

    // ---------------------------------------------------------
}
