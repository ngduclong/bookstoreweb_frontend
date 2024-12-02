import { ClientModel } from "./client";
import { CenterModel } from "./center";

export interface ClientGroupModel {
    id?: string;
    name?: string;
    code?: string;
    clients?: ClientModel[] | [];
    center?: CenterModel;
    keyword?: string;
    enabled?: boolean;
    created?: Date;
}