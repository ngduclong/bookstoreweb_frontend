
import { UserModel } from "./user";
import { FhubTvModel } from "./fhubtv";

export interface LogModel {
    id?: string;
    model?: string;
    modelId?: string;
    modelDetail?: string;
    action?: string;
    value?: string;
    created?: Date;
    createdBy?: UserModel;
}