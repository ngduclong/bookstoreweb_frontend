export interface ElectronAPI {
    videoStreaming: (url: string) => Promise<string>;
    getElectronSettings: () => Promise<any>;
    getVideoConvertingPercent: () => Promise<number>;
    getCommand: () => Promise<any>;
}


declare global {
    interface Window {
        electronAPI: ElectronAPI;
    }
}