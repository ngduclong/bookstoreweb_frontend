import { CenterModel } from "./center";

export interface BookstoreModel {
    id?: string;
    name?: string;
    code?: string;
    center?: CenterModel;
    keyword?: string;
    enabled?: boolean;
    created?: Date;
}