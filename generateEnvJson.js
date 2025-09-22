// generateAngularEnv.js
const fs = require("fs");
const dotenv = require("dotenv");
const path = require("path");

let envConfig = {
    ...dotenv.config().parsed,
    ...dotenv.config({ path: ".env.local" }).parsed,
};

let ignoreKey = ["proxyTargetUrl", "proxyTargetFhubUrl"];

for (const key in envConfig) {
    if (ignoreKey.includes(key)) delete envConfig[key];
}

const jsonContent = JSON.stringify(envConfig, null, 2);

fs.writeFileSync(
    path.join(__dirname, "src/environments/environment.generated.json"),
    jsonContent,
    (err) => {
        if (err) {
            console.error("Error writing environment JSON file:", err);
        } else {
            console.log("Environment JSON file generated successfully.");
        }
    }
);
