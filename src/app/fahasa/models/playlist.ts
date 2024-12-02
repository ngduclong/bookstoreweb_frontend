export interface PlaylistModel {
    name: string;
    url: string;
    volume?: number | 10;
    scale?: number | 1;
    isConvert?: boolean | false;
    description?: string | '';
}