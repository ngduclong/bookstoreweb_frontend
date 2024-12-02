import { CenterModel } from "./center";
import { ClientModel } from "./client";
import { ClientGroupModel } from "./clientgroup";

export interface VideoModel {
    id?: string;
    name?: string;
    url?: string;
    description?: string;
    volume?: number;
    priority?: number;
    scale?: number;
    sort?: number;
    clients?: ClientModel[] | [];
    clientGroups?: ClientGroupModel[] | [];
    center?: CenterModel;
    expiredDate?: Date;
    isConvert?: boolean;
    keyword?: string;
    enabled?: boolean;
    created?: Date;
}