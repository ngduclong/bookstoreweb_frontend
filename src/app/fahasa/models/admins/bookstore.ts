import { CenterModel } from "./center";
import { UserModel } from "./user";

export interface BookstoreModel {
    id?: string;
    name?: string;
    code?: string;
    center?: CenterModel;
    keyword?: string;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}