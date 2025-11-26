import { BookstoreModel } from "./bookstore";
import { UserModel } from "./user";

export interface FhubTvModel {
    id?: string;
    name?: string;
    serial?: string;
    isHorizontal?: boolean;
    isLock?: boolean;
    bookstore?: BookstoreModel;
    info?: string;
    keyword?: string;
    description?: string;
    isOnline?: boolean;
    uptime?: string;
    videoFiles?: string[];
    videoSize?: number;
    enabled?: boolean;
    created?: Date;
    updated?: Date;
    createdBy?: UserModel;
    updatedBy?: UserModel;
}