const { readConfig } = require('./protocol');
const { createSmartGridService } = require('./service');
const config = readConfig(process.env);
const service = createSmartGridService({ config,
  publish: (topic, message) => require('../realtime/mqtt.service').publishSmartGrid(topic, message) });
module.exports = { config, service };
