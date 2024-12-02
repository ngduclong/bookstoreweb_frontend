import { UserModel } from "./user";

export interface CenterModel {
    id?: string;
    name?: string;
    code?: string;
    keyword?: string;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}