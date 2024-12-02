import { BookstoreModel } from "./bookstore";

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
}