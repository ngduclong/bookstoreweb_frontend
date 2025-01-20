import { RoleModel } from "./role";

export interface UserModel {
    id?: string;
    userId?: string;
    isAdmin?: boolean;
    roles?: RoleModel[] | [];
    email?: string;
    name?: string;
    surname?: string;
    photo?: string;
    centers?: any[];
    keyword?: string;
    homePage?: string;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}