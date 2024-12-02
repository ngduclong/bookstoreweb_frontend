const environment = require('./environments/environment.dev.json');
const dotenv = require('dotenv');

function getProxyConfig() {
    const envData = { ...environment, ...dotenv.config().parsed, ...dotenv.config({ path: '.env.local' }).parsed };
    
    console.log('----------');
    console.log('Proxy Angular Started');
    console.log('- Backend  : path ' + envData.proxyApiUrl + ' => ' + envData.proxyTargetUrl);
    console.log('- Fhub     : path ' + envData.proxyApiFhubUrl + ' => ' + envData.proxyTargetFhubUrl);
    console.log('- Fhub adv : path ' + envData.proxyApiFhubAdvUrl + ' => ' + envData.proxyTargetFhubAdvUrl);
    console.log('----------');

    return {
        [envData.proxyApiUrl]: {
            target: envData.proxyTargetUrl,
            secure: false,
            pathRewrite: { ["^" + envData.proxyApiUrl]: "" },
            changeOrigin: true
        },
        [envData.proxyApiFhubUrl]: {
            target: envData.proxyTargetFhubUrl,
            secure: false,
            pathRewrite: { ["^" + envData.proxyApiFhubUrl]: "" },
            changeOrigin: true
        },
        [envData.proxyApiFhubAdvUrl]: {
            target: envData.proxyTargetFhubAdvUrl,
            secure: false,
            pathRewrite: { ["^" + envData.proxyApiFhubAdvUrl]: "" },
            changeOrigin: true
        }
    };
}

module.exports = getProxyConfig();
