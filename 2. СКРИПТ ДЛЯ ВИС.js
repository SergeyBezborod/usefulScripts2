// Данные услуг из МФЦ для создания их в ВИС
const services = [
    {
        test: "test"
    }
];

const applicantFL = "test1";
const applicantUL = "test2";
const applicantIP = "test3";

const mapping = "";

const createdServicesData = [];

// Адрес целевого стенда ВИС услуг
const VIS_URL = "";

const newUUID = () => crypto.randomUUID();

async function timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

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

async function waitForProcessFinish(processID) {
    const payload = {
        "processId": processID
    };
    let status = "";
    while (status !== "finished") {
        await timeout(2000);
        const response = await postRequest(`${VIS_URL}/...`, payload);
        status = response.status;
        console.log(`  ℹ️ Статус процесса: ${status}`);
    }
}

async function serviceCreation(service, index, total) {
    const serviceStartTime = performance.now();

    const processObjectId = newUUID();
    const serviceObjectId = newUUID();

    console.log(`%c🔄[${index} из ${total}] Обработка услуги: ${service.title}`, 'color: green; font-weight: bold');
    console.log(`  🆔 Process ID: ${processObjectId}`);
    console.log(`  🆔 Service ID: ${serviceObjectId}`);

    const createPayload = {
        "":""
    };


    if (service.person) createPayload.applicantTypes.push(applicantFL);
    if (service.sole) createPayload.applicantTypes.push(applicantIP);
    if (service.legal) createPayload.applicantTypes.push(applicantUL);

    const variablesPayload = {
        "processId": processObjectId,
        "objectId": processObjectId
    };

    const extResponsePayload = {
        "":""
    };

    try {
        console.log(`  📤 Отправка запроса: Create`);
        await postRequest(`${VIS_URL}/...`, createPayload)
        console.log(`  ✅ Запрос Create успешно отправлен`);

        await waitForProcessFinish(processObjectId);

        console.log(`  📥 Получение переменных процесса...`);
        const variablesData = await postRequest(`${VIS_URL}/...`, variablesPayload)
        console.log(`  📦 Переменные получены`);

        const serviceSettingsObjectId = newUUID();
        const batchSubmitPayload = {
            "":""
        };

        console.log(`  📤 Отправка batchSubmit...`);
        await postRequest(`${VIS_URL}/.../${serviceObjectId}`, batchSubmitPayload)
        console.log(`  ✅ batchSubmit успешно отправлен`);

        console.log(`  📤 Запрос данных ext...`);
        const extResponse = await postRequest(`${VIS_URL}/...`, extResponsePayload)
        console.log(`  📦 Ответ extResponse:\n${JSON.stringify(extResponse)}`);

        const org_objectID = newUUID();
        const batchSubmitPayload1 = {
            "":""
        };


        console.log(`  📤 Отправка batchSubmit...`);
        await postRequest(`${VIS_URL}/.../${org_objectID}`, batchSubmitPayload1)
        console.log(`  ✅ batchSubmit успешно отправлен`);

        const extResponse1Payload = {
            "":""
        };

        console.log(`  📤 Запрос данных ext...`);
        const extResponse1 = await postRequest(`${VIS_URL}/...`, extResponse1Payload)
        console.log(`  📦 Ответ extResponse1:\n${JSON.stringify(extResponse1)}`);

        const sideServiceMFCPayload = {
            "":""
        }

        const sideServiceMFCObjectId = newUUID();
        const sideServiceMFCResponse = await postRequest(`${VIS_URL}/.../${sideServiceMFCObjectId}`, sideServiceMFCPayload)
        console.log(`  📦 Ответ sideServiceMFCResponse:\n${JSON.stringify(sideServiceMFCResponse)}`);

        const sideFormSettingsMFCPayload = {
            "":""
        }

        const sideFormSettingsMFCObjectId = newUUID();
        const sideFormSettingsMFCResponse = await postRequest(`${VIS_URL}/.../${sideFormSettingsMFCObjectId}`, sideFormSettingsMFCPayload)
        console.log(`  📦 Ответ sideFormSettingsMFCResponse:\n${JSON.stringify(sideFormSettingsMFCResponse)}`);

        const sideServiceRPEUPayload = {
            "":""
        }

        const sideServiceRPEUObjectId = newUUID();
        const sideServiceRPEUResponse = await postRequest(`${VIS_URL}/.../${sideServiceRPEUObjectId}`, sideServiceRPEUPayload)
        console.log(`  📦 Ответ sideServiceRPEUResponse:\n${JSON.stringify(sideServiceRPEUResponse)}`);

        const sideFormSettingsRPEUPayload = {
            "":""
        }

        const sideFormSettingsRPEUObjectId = newUUID();
        const sideFormSettingsRPEUResponse = await postRequest(`${VIS_URL}/.../${sideFormSettingsRPEUObjectId}`, sideFormSettingsRPEUPayload)
        console.log(`  📦 Ответ sideFormSettingsRPEUResponse:\n${JSON.stringify(sideFormSettingsRPEUResponse)}`);

        const newServiceData = {
            title: service.title,
            serviceId: serviceObjectId,
            forms: {
                rv: variablesData.newRVFormId || null,
                mfc: variablesData.newMFCFormId || null,
                rpeu: variablesData.newRPEUFormId || null,
                subform: variablesData.newSubformId || null
            },
            organizationId: org_objectID,
            externalServices: {
                mfc: {
                    serviceId: sideServiceMFCObjectId,
                    formSettingsId: sideFormSettingsMFCObjectId
                },
                rpeu: {
                    serviceId: sideServiceRPEUObjectId,
                    formSettingsId: sideFormSettingsRPEUObjectId
                }
            }
        };
        createdServicesData.push(newServiceData);

        const serviceFullTime = (performance.now() - serviceStartTime) / 1000;
        console.log(`  %c🎉 Услуга "${service.title}" успешно создана за ${serviceFullTime.toFixed(2)} секунд`, 'color: dodgerblue; font-weight: bold');
        console.log("──────────────────────────────────────────────");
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
        await serviceCreation(services[i], i + 1, total);
    }

    console.log('%c📦 Сводка созданных объектов:', 'color: orange; font-weight: bold');
    createdServicesData.forEach((service, index) => {
        console.log(`%cУслуга ${index + 1}: ${service.title}`, 'color: orange; font-weight: bold');
        console.log(`  🔹 Мастер-запись: ${service.serviceId}`);
        console.log("  🔹 Форма РВ:", service.forms.rv);
        console.log("  🔹 Форма МФЦ:", service.forms.mfc);
        console.log("  🔹 Форма РПГУ:", service.forms.rpeu);
        console.log("  🔹 Подформа:", service.forms.subform);
        console.log("  🔹 Организация:", service.organizationId);
        console.log("  🔹 Услуга для внешних систем (МФЦ):", service.externalServices.mfc.serviceId);
        console.log("  🔹 Настройка формы  для внешних систем (МФЦ):", service.externalServices.mfc.formSettingsId);
        console.log("  🔹 Услуга для внешних систем (РПГУ):", service.externalServices.rpeu.serviceId);
        console.log("  🔹 Настройка формы  для внешних систем (РПГУ):", service.externalServices.rpeu.formSettingsId);
        console.log("──────────────────────────────────────────────");
    });

    const jsonString = JSON.stringify(createdServicesData, null, 2);
    console.log('%c📦 Сводка созданных объектов (JSON-строка):', 'color: orange; font-weight: bold');
    console.log(jsonString);

    const fullTime = (performance.now() - fullStartTime) / 1000;
    console.log(`%c⏱️ Все услуги созданы за ${fullTime.toFixed(2)} секунд`, 'color: orange; font-weight: bold');
}

runAll();