import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { AppLayoutComponent } from "./layout/app.layout.component";
import { BookstoreAvailable, BookstorePageChecking } from '@commons/BookstoreService';
import { AuthGuard } from '@commons/AuthGuard';

const routes: Routes = [
    { path: '', canActivate: [BookstoreAvailable], title: 'Tra Cứu Thông tin sản phẩm', loadChildren: () => import('./fahasa/components/product-info/product-info.module').then(m => m.ProductInfoModule), data: { top_title: 'Product Info' } },
    { path: 'bookstore/:bsCode', title: 'Tra Cứu Thông tin sản phẩm', loadChildren: () => import('./fahasa/components/product-info/product-info.module').then(m => m.ProductInfoModule), data: { top_title: 'Product Info' } },
    { path: 'bookstore/:bsCode/:clientCode', title: 'Tra Cứu Thông tin sản phẩm', loadChildren: () => import('./fahasa/components/product-info/product-info.module').then(m => m.ProductInfoModule), data: { top_title: 'Product Info' } },
    { path: 'bookstore', canActivate: [BookstorePageChecking], title: 'Chọn nhà sách', loadChildren: () => import('./fahasa/components/bookstore/bookstore.module').then(m => m.BookstoreModule), data: { top_title: 'Bookstore' } },
    {
        path: 'admins', component: AppLayoutComponent,
        canActivate: [AuthGuard],
        children: [
            { path: '', title: 'Dashboard', loadChildren: () => import('./fahasa/components/admins/dashboard/dashboard.module').then(m => m.DashboardModule), data: { top_title: 'Dashboard' } },
            { path: 'center', title: 'Center Management', loadChildren: () => import('./fahasa/components/admins/center/center.module').then(m => m.CenterModule), data: { top_title: 'Center' } },
            { path: 'bookstore', title: 'Bookstore Management', loadChildren: () => import('./fahasa/components/admins/bookstore/bookstore.module').then(m => m.BookstoreModule), data: { top_title: 'Bookstore' } },
            { path: 'client', title: 'Client Management', loadChildren: () => import('./fahasa/components/admins/client/client.module').then(m => m.ClientModule), data: { top_title: 'Client' } },
            { path: 'client/:centerCode', title: 'Client Management', loadChildren: () => import('./fahasa/components/admins/client/client.module').then(m => m.ClientModule), data: { top_title: 'Client' } },
            { path: 'clientgroup', title: 'Client Group', loadChildren: () => import('./fahasa/components/admins/clientgroup/clientgroup.module').then(m => m.ClientGroupModule), data: { top_title: 'Client Group' } },
            { path: 'clientgroup/:centerCode', title: 'Client Group', loadChildren: () => import('./fahasa/components/admins/clientgroup/clientgroup.module').then(m => m.ClientGroupModule), data: { top_title: 'Client Group' } },
            { path: 'video', title: 'Video Management', loadChildren: () => import('./fahasa/components/admins/video/video.module').then(m => m.VideoModule), data: { top_title: 'Video' } },
            { path: 'video/:centerCode', title: 'Video Management', loadChildren: () => import('./fahasa/components/admins/video/video.module').then(m => m.VideoModule), data: { top_title: 'Video' } },
            { path: 'fhubtv', title: 'FhubTv Management', loadChildren: () => import('./fahasa/components/admins/fhubtv/fhubtv.module').then(m => m.FhubTvModule), data: { top_title: 'ThubTv' } },
            { path: 'fhubtv/:centerCode', title: 'FhubTv Management', loadChildren: () => import('./fahasa/components/admins/fhubtv/fhubtv.module').then(m => m.FhubTvModule), data: { top_title: 'ThubTv' } },
            { path: 'user', title: 'User Management', loadChildren: () => import('./fahasa/components/admins/user/user.module').then(m => m.UserModule), data: { top_title: 'User' } },
            { path: 'role', title: 'Role Management', loadChildren: () => import('./fahasa/components/admins/role/role.module').then(m => m.RoleModule), data: { top_title: 'Role' } },
            { path: 'log', title: 'Log Management', loadChildren: () => import('./fahasa/components/admins/log/log.module').then(m => m.LogModule), data: { top_title: 'Log' } },
            { path: 'setting', title: 'Setting Management', loadChildren: () => import('./fahasa/components/admins/setting/setting.module').then(m => m.SettingModule), data: { top_title: 'Setting' } },
        ],
    },
    { path: 'login', title: 'Đăng nhập', loadChildren: () => import('./fahasa/components/admins/login/login.module').then(m => m.LoginModule), data: { top_title: 'Login' } },
    { path: '**', redirectTo: 'bookstore' },
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', onSameUrlNavigation: 'ignore', useHash: false })],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
