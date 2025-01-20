import { ClientModel } from "./client";
import { CenterModel } from "./center";
import { UserModel } from "./user";

export interface ClientGroupModel {
    id?: string;
    name?: string;
    code?: string;
    clients?: ClientModel[] | [];
    center?: CenterModel;
    keyword?: string;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}