import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { LayoutService } from "@commons/GlobalService";

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    constructor(public layoutService: LayoutService) { }


    ngOnInit() {

        this.model = [];

        if (this.layoutService.profile?.roles) {
            for (let item of this.layoutService.profile?.roles as any[]) {
                let items: any[] = [];

                if (item.isShowAutoTv) {
                    items.push(
                        {
                            label: 'Máy Tra Giá',
                            icon: 'pi pi-fw ' + this.layoutService.icons['Client'],
                            items: [
                                { label: 'Máy Tra Giá', icon: 'pi pi-fw ' + this.layoutService.icons['Client'], routerLink: [`/admins/client/${item.code}`] },
                                { label: 'Nhóm Máy Tra Giá', icon: 'pi pi-fw ' + this.layoutService.icons['Client Group'], routerLink: [`/admins/clientgroup/${item.code}`] },
                                { label: 'Video', icon: 'pi pi-fw ' + this.layoutService.icons['Video'], routerLink: [`/admins/video/${item.code}`] }
                            ]
                        }
                    );
                }

                if (item.isShowFhubTv) {
                    items.push(
                        {
                            label: 'Tv Quảng Cáo',
                            icon: 'pi pi-fw ' + this.layoutService.icons['FhubTv'],
                            items: [
                                { label: 'Tv Quảng Cáo', icon: 'pi pi-fw ' + this.layoutService.icons['FhubTv'], routerLink: [`/admins/fhubtv/${item.code}`] }
                            ]
                        }
                    );
                }

                if (items.length) {
                    this.model.push({
                        label: item.name,
                        icon: 'pi pi-fw ' + this.layoutService.icons['Center'],
                        items: items
                    });
                }
            }
        }



        if (this.layoutService.profile?.isAdmin) {
            this.model.push({
                label: 'Management',
                items: [
                    {
                        label: 'Máy Tra Giá',
                        icon: 'pi pi-fw ' + this.layoutService.icons['Client'],
                        items: [
                            { label: 'Máy Tra Giá', icon: 'pi pi-fw ' + this.layoutService.icons['Client'], routerLink: ['/admins/client'] },
                            { label: 'Nhóm Máy Tra Giá', icon: 'pi pi-fw ' + this.layoutService.icons['Client Group'], routerLink: ['/admins/clientgroup'] },
                            { label: 'Video', icon: 'pi pi-fw ' + this.layoutService.icons['Video'], routerLink: ['/admins/video'] },
                        ]
                    },
                    {
                        label: 'Tv Quảng Cáo',
                        icon: 'pi pi-fw ' + this.layoutService.icons['FhubTv'],
                        items: [
                            { label: 'Tv Quảng Cáo', icon: 'pi pi-fw ' + this.layoutService.icons['FhubTv'], routerLink: ['/admins/fhubtv'] },
                        ]
                    },
                    // { label: 'Trung Tâm', icon: 'pi pi-fw ' + this.layoutService.icons['Center'], routerLink: ['/admins/center'] },
                    { label: 'Nhà Sách', icon: 'pi pi-fw ' + this.layoutService.icons['Bookstore'], routerLink: ['/admins/bookstore'] },
                    // { label: 'User', icon: 'pi pi-fw ' + this.layoutService.icons['User'], routerLink: ['/admins/user'] },
                    // { label: 'Role ', icon: 'pi pi-fw ' + this.layoutService.icons['Role'], routerLink: ['/admins/role'] },
                    { label: 'Setting ', icon: 'pi pi-fw ' + this.layoutService.icons['Setting'], routerLink: ['/admins/setting'] },
                    { label: 'Log ', icon: 'pi pi-fw ' + this.layoutService.icons['Log'], routerLink: ['/admins/log'] },
                ]
            });
        }
    }
}
