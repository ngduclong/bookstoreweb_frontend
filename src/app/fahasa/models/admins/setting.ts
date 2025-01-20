
export interface SettingModel {
    id?: string;
    settingKey?: string;
    settingValue?: string;
    valueType?: string;
    isPrivate?: boolean | false;
    enabled?: boolean;
}