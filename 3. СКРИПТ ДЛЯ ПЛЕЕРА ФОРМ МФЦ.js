const services = [
    {
        title: "СКРИПТ услуга для теста 3",
        eid: "13221230",
        lid: "13221230",
        person: true,
        sole: false,
        legal: false,
        department_id: "16153574",
        department_title: "Тестовая организация для ПМИ по услугам",
        send_method: "directVis2",
        handler_type: "PLAYER_FORM",
        dayCount: 30,
        workDays: true,
    }
];

const MFC_URL = "";

async function postRequest(url, payload) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Accept": "*/*",
                "Content-Type": "application/json",
                "X-Requested-With": "XMLHttpRequest"
            },
            credentials: "include",
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Статус ошибки: ${response.status}`);
        }

        const text = await response.text();
        return text ? JSON.parse(text) : {};
    } catch (error) {
        console.log(`%c❌ Ошибка запроса ${url}:`, 'color: red; font-weight: bold');
        console.error(error.message);
        return {};
    }
}

async function servicePlayerFormCreation(service, index, total){
    try {
        const serviceStartTime = performance.now();
        console.log(`%c🔄[${index} из ${total}] Обработка услуги: ${service.title}`, 'color: green; font-weight: bold');
        const playerFormServicePayload = {
            test: "test"
        };

        const playerFormServiceResponse = await postRequest(`${MFC_URL}/...`, playerFormServicePayload);
        console.log(`  ✅ Запрос Create успешно отправлен`);
        console.log(`  📦 Ответ: `, playerFormServiceResponse);
        const serviceFullTime = (performance.now() - serviceStartTime) / 1000;
        console.log(`  %c🎉 Услуга "${service.title}" успешно создана за ${serviceFullTime.toFixed(2)} секунд`, 'color: dodgerblue; font-weight: bold');
    } catch (error) {
        console.log(`  %c❌ Ошибка при обработке услуги ${service.title}:`, 'color: red; font-weight: bold');
        console.error(error.message);
        console.log("──────────────────────────────────────────────");
    }
}

async function runAll() {
    const fullStartTime = performance.now();
    const total = services.length;

    for (let i = 0; i < total; i++) {
        await servicePlayerFormCreation(services[i], i + 1, total);
    }

    const fullTime = (performance.now() - fullStartTime) / 1000;
    console.log(`%c⏱️ Все услуги созданы за ${fullTime.toFixed(2)} секунд`, 'color: orange; font-weight: bold');
}

runAll()