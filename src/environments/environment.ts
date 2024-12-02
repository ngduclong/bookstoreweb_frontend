import data from "src/environments/environment.json";
import generated from "src/environments/environment.generated.json";

export const environment = { ...data, ...generated };