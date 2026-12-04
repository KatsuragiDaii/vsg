const mqtt = require('mqtt');
const smartgrid = require('../smartgrid/runtime');
const { publishOnce } = require('../smartgrid/publish');

let client;
let socket = null;

module.exports = async ( url, topics, callback ) => {

    const clientId = `mqtt_${Math.random().toString(16).slice(3)}`

    console.log(`Connecting to ${url}`,topics )

    client = mqtt.connect(url, {
        clientId, clean: true, connectTimeout: 4000, reconnectPeriod: 1000, queueQoSZero: false
    });

    client.on( "connect", () => {
        smartgrid.service.setConnected(true);
        console.log(`MQTT connection to ${url} success, your id ${clientId}`);

        const subscriptions = smartgrid.config.configured ? [...new Set([...topics, smartgrid.config.telemetryTopic])] : topics;
        client.subscribe(subscriptions, function (err) {
            if (err) console.warn('Langganan MQTT gagal; periksa konfigurasi broker.');
        })


    })

    // Register once, not once per reconnect; duplicate listeners would replay
    // telemetry to both the legacy history and the five-second recorder.
    client.on("message", (topic, payload, packet) => {
        let data;
        try { data = JSON.parse(payload.toString()); }
        catch (_) { console.warn("Pesan MQTT bukan JSON yang valid; diabaikan."); return; }
        if (!data || typeof data !== "object" || Array.isArray(data)) return;
        if (smartgrid.config.configured && topic === smartgrid.config.telemetryTopic) {
            smartgrid.service.receive(data, { retained: Boolean(packet?.retain) });
            return;
        }
        const split = topic.split("/");
        if (split.length < 4) return;
        callback(socket, split[2], split[3], data);
    });
    client.on("error", () => console.warn("Koneksi MQTT terganggu; menunggu sambungan ulang."));
    client.on("offline", () => smartgrid.service.setConnected(false));
    client.on("close", () => smartgrid.service.setConnected(false));

}

module.exports.setSocketForMQTT = (params) => {
    socket = params;
}

module.exports.publishSmartGrid = (topic, message) => publishOnce(client, topic, message);

module.exports.mqttEmiter = async (params) => {
    const promise = new Promise(
        (resolve,reject) => {
            const json = { [params.data.tag]: params.data.value }
            client.publish(params.command,JSON.stringify(json));
            console.log("realtime/mqtt.service.js",params.command,json)
            resolve({state:true,data:{msg:"emiter ok"}})
        }
    )
    return promise;
}
