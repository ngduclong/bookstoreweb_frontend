import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { LayoutService, store } from '@commons/GlobalService';
import { LanguageService } from '@services/commons/language.service';
import { BookstoreService } from '@services/bookstore.service';
import { UtilService } from '@commons/UtilService';
import { SelectItemModel } from '@models/component';
import { BookstoreModel } from '@models/admins/bookstore';

/**
 * @author lamhung
 *
 */
@Component({
    selector: 'app-product',
    templateUrl: './bookstore.component.html',
})
export class BookstoreComponent implements OnInit {

    contentLoaded: boolean = false;
    bookstores: SelectItemModel[] = [];

    constructor(
        public layoutService: LayoutService,
        private router: Router,
        private route: ActivatedRoute,
        public languageService: LanguageService,
        private utilService: UtilService,
        private bookstoreService: BookstoreService,
    ) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            if (params.has('bsCode')) {
                let bsCode = params.get('bsCode') || store.EMPTY;
                if (this.utilService.parseString(bsCode)) {
                    this.bookstoreService.setBookstore(this.utilService.parseString(bsCode));
                    this.router.navigate(['/']);
                    return;
                }
            }
            this.initComponent();
        });
    }


    // ------------------ init -------------------------
    async initComponent() {
        let bookstoreList = await this.bookstoreService.getBookstoreList();

        if (bookstoreList) {
            (bookstoreList as BookstoreModel[]).forEach(item => {
                this.bookstores.push({
                    label: item.name,
                    value: item.code
                });
            });
        }

        this.contentLoaded = true;
    }
    // ---------------------------------------------------------

    // ------------------ Event Method -------------------------

    async getBookstoreList() {
        return await this.bookstoreService.getBookstoreList();
    }

    onChangeBookstore(event: any): void {
        if (event.value?.value) {
            this.bookstoreService.setBookstore(this.utilService.parseString(event.value.value));
            this.router.navigate(['/']);
        }
    }

    // ---------------------------------------------------------
}
