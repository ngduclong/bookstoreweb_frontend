import { CenterModel } from "./center";
import { BookstoreModel } from "./bookstore";

export interface RoleModel {
    id?: string;
    name?: string;
    code?: string;
    isClientEditer?: boolean | false;
    isClientGroupEditer?: boolean | false;
    isVideoEditer?: boolean | false;
    centers?: CenterModel[] | [];
    bookstores?: BookstoreModel[] | [];
    keyword?: string;
    enabled?: boolean;
    created?: Date;
}