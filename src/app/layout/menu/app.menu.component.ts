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
                this.model.push({
                    label: item.name,
                    icon: 'pi pi-fw ' + this.layoutService.icons['Center'],
                    items: [
                        { label: 'Thiết Bị', icon: 'pi pi-fw ' + this.layoutService.icons['Client'], routerLink: [`/admins/client/${item.code}`] },
                        { label: 'Nhóm Thiết Bị', icon: 'pi pi-fw ' + this.layoutService.icons['Client Group'], routerLink: [`/admins/clientgroup/${item.code}`] },
                        { label: 'Video', icon: 'pi pi-fw ' + this.layoutService.icons['Video'], routerLink: [`/admins/video/${item.code}`] }
                    ]
                });
            }
        }



        if (this.layoutService.profile?.isAdmin) {
            this.model.push({
                label: 'Management',
                items: [
                    { label: 'Trung Tâm', icon: 'pi pi-fw ' + this.layoutService.icons['Center'], routerLink: ['/admins/center'] },
                    { label: 'Nhà Sách', icon: 'pi pi-fw ' + this.layoutService.icons['Bookstore'], routerLink: ['/admins/bookstore'] },
                    { label: 'Thiết bị', icon: 'pi pi-fw ' + this.layoutService.icons['Client'], routerLink: ['/admins/client'] },
                    { label: 'Nhóm thiết bị', icon: 'pi pi-fw ' + this.layoutService.icons['Client Group'], routerLink: ['/admins/clientgroup'] },
                    { label: 'Video', icon: 'pi pi-fw ' + this.layoutService.icons['Video'], routerLink: ['/admins/video'] },
                    { label: 'User', icon: 'pi pi-fw ' + this.layoutService.icons['User'], routerLink: ['/admins/user'] },
                    { label: 'Role ', icon: 'pi pi-fw ' + this.layoutService.icons['Role'], routerLink: ['/admins/role'] },
                ]
            });
        }
    }
}
