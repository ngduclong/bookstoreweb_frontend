import { CenterModel } from "./center";
import { BookstoreModel } from "./bookstore";
import { UserModel } from "./user";

export interface RoleModel {
    id?: string;
    name?: string;
    code?: string;
    isShowFhubTv?: boolean | false;
    isFhubTvEditer?: boolean | false;
    isShowAutoTv?: boolean | false;
    isClientEditer?: boolean | false;
    isClientGroupEditer?: boolean | false;
    isVideoEditer?: boolean | false;
    centers?: CenterModel[] | [];
    bookstores?: BookstoreModel[] | [];
    keyword?: string;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}