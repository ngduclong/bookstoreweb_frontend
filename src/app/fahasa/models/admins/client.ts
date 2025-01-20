import { BookstoreModel } from "./bookstore";
import { UserModel } from "./user";

export interface ClientModel {
    id?: string;
    name?: string;
    code?: string;
    volume?: number;
    enviroment?: string;
    serial?: string;
    bookstore?: BookstoreModel;
    info?: string;
    keyword?: string;
    isOnline?: boolean;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}