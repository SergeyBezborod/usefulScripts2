// Данные по услугам для создания в МФЦ
const services = [
    {
        title: "Тестовая услуга (ВИС + МФЦ)",
        eid: "",
        lid: "",
        person: true,
        sole: false,
        legal: false,
        department_id: "123456",
        department_title: "Тестовое ведомство",
        send_method: "directVis2",
        handler_type: "PLAYER_FORM",
        dayCount: 30,
        workDays: true,
    },
    {
        title: "Тестовая услуга (ВИС + МФЦ)2",
        eid: "",
        lid: "",
        person: true,
        sole: true,
        legal: true,
        department_id: "123456",
        department_title: "Тестовое ведомство",
        send_method: "directVis2",
        handler_type: "PLAYER_FORM",
        dayCount: 30,
        workDays: true,
    }
];

// Данные по услугам для последующего заведения в ВИС
let servicesVIS = services;

// Адрес целевого стенда МФЦ
const URL_MFC = ""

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

async function service_creation_start(service) {
    const service_creation_start_payload = {
        "":""
    };

    try {
        await postRequest(`${URL_MFC}/...`, service_creation_start_payload)
        console.log(`  🔹 Создана запись в редакторе услуг`);
    } catch (error) {
        console.log(`  %c❌ Ошибка при создании записи для услуги "${service.title}":`, 'color: red; font-weight: bold');
        console.error(error.message);
        console.log("──────────────────────────────────────────────");
        return;
    }
}

async function service_finding_data(service) {
    const service_finding_data_payload = {
        "":""
    };

    try {
        const response = await postRequest(`${URL_MFC}/...`, service_finding_data_payload);

        if (
            Array.isArray(response) &&
            response.length > 0 &&
            response[0].result?.records?.length > 0
        ) {
            const record = response[0].result.records[0];
            const lid = record.id.lid;
            const eid = record.id.eid;

            console.log(`  🔹 Запись найдена в редакторе услуг, eid и lid записи получены`);
            return [eid, lid]
        } else {
            console.log(`  ❌ Запись по услуге "${service.title}" не найдена`);
            return null;
        }
    } catch (error) {
        console.log(`  %c❌ Ошибка при поиске записи по услуге "${service.title}":`, 'color: red; font-weight: bold');
        console.error(error.message);
        console.log("──────────────────────────────────────────────");
        return;
    }
}

async function service_adding_branches(service, eid, lid) {
    const service_adding_branches_payload = {
        "":""
    }

    try {
        await postRequest(`${URL_MFC}/...`, service_adding_branches_payload)
        console.log(`  🔹 Филиалы МФЦ сохранены внутри записи по услуге`);
    } catch (error) {
        console.log(`  %c❌ Ошибка при сохранении списка филиалов для услуги "${service.title}":`, 'color: red; font-weight: bold');
        console.error(error.message);
        console.log("──────────────────────────────────────────────");
        return;
    }
}

async function service_updating(service, eid, lid) {
    const service_updating_payload = {
        "action": "customServiceInfoService",
        "method": "saveDescription",
        "data": [
            {
                "networkFolder": "",
                "eid": eid,
                "lid": lid,
                "title": service.title,
                "text": null,
                "person": service.person,
                "sole": service.sole,
                "legal": service.legal,
                "formJson": "[]",
                "formPrintTemplate": "",
                "departmentId": service.department_id,
                "groupTitle": "",
                "sendMethod": "directVis2",
                "allowDelay": false,
                "sendByCourier": true,
                "formTemplate": "",
                "serviceTerms": [
                    {
                        "id": 13253785,
                        "kind": {
                            "id": "RECEIVE",
                            "name": "RECEIVE",
                            "description": "Приём и обработка документов в МФЦ",
                            "involvedInCalculation": true,
                            "phaseNumber": 1,
                            "defaultLength": 1
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    },
                    {
                        "id": 13253786,
                        "kind": {
                            "id": "ISSUANCE",
                            "name": "ISSUANCE",
                            "description": "Выдача документов в МФЦ",
                            "involvedInCalculation": true,
                            "phaseNumber": 3,
                            "defaultLength": 1
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    },
                    {
                        "id": 13253787,
                        "kind": {
                            "id": "OIV",
                            "name": "OIV",
                            "description": "Оказание услуги в ОИВ",
                            "involvedInCalculation": true,
                            "phaseNumber": 2,
                            "defaultLength": 30
                        },
                        "dayCount": service.dayCount,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": service.workDays
                    },
                    {
                        "id": 13253788,
                        "kind": {
                            "id": "RETURN_UNCLAIMED_RESULT",
                            "name": "RETURN_UNCLAIMED_RESULT",
                            "description": "Возврат невостребованных результатов",
                            "involvedInCalculation": false,
                            "phaseNumber": null,
                            "defaultLength": 30
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    },
                    {
                        "id": 13253789,
                        "kind": {
                            "id": "INTERDEPARTMENTAL_REQUEST",
                            "name": "INTERDEPARTMENTAL_REQUEST",
                            "description": "МВ запрос",
                            "involvedInCalculation": true,
                            "phaseNumber": 4,
                            "defaultLength": 1
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    },
                    {
                        "id": 13253790,
                        "kind": {
                            "id": "SENT_BY_COURIER",
                            "name": "SENT_BY_COURIER",
                            "description": "Отправка в бумажном виде",
                            "involvedInCalculation": false,
                            "phaseNumber": null,
                            "defaultLength": 1
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    },
                    {
                        "id": 13253791,
                        "kind": {
                            "id": "ADDITIONAL_DOCUMENTS",
                            "name": "ADDITIONAL_DOCUMENTS",
                            "description": "Донос документов",
                            "involvedInCalculation": false,
                            "phaseNumber": null,
                            "defaultLength": 1
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    },
                    {
                        "id": 13253792,
                        "kind": {
                            "id": "SENT_TO_VIS",
                            "name": "SENT_TO_VIS",
                            "description": "Отправка в ВИС",
                            "involvedInCalculation": false,
                            "phaseNumber": null,
                            "defaultLength": 1
                        },
                        "dayCount": 1,
                        "fieldName": null,
                        "fieldValue": null,
                        "expiredSoonDayCount": 0,
                        "dateType": "DAY",
                        "workingCalendarUsed": true
                    }
                ],
                "serviceTermSameDay": false,
                "printCodes": "",
                "realEstateInfoFieldAdded": false,
                "pkPvdNumberFieldAdded": false,
                "pkPvdNumberFieldRequired": false,
                "code": "",
                "mevDepartmentGuids": [],
                "templateFileBase64": null,
                "templateFileExtension": "",
                "useRequesterBlock": false,
                "useDocumentsGrid": true,
                "plusOneDay": false,
                "level": "REGIONAL",
                "frguServiceId": "",
                "notRender": false,
                "notRelevant": false,
                "syncService": false,
                "syncMdm": false,
                "extraterritoriality": false,
                "digital": false,
                "dontUseTemplateHeader": false,
                "shortTitle": "",
                "paid": false,
                "mevCode": "",
                "sitServiceCode": "",
                "conditionalPrintTemplateDtos": [],
                "formXmlTemplate": null,
                "onlineOnly": true,
                "interdepartmentalRequestDocuments": false,
                "parentServiceEid": null,
                "parentServiceLid": null,
                "sentToVisTemplate": "",
                "sentToVisRequestTemplate": "",
                "fastSending": true,
                "notEditableInProcess": false,
                "frguCodes": {},
                "rejectionReasonCodes": null,
                "sendToCallCenter": false,
                "complexEnable": false,
                "adapter": "",
                "isPkpvd": false,
                "serviceTypeId": null,
                "handlerType": "PLAYER_FORM",
                "mrsCode": "",
                "resultIsGettingViaEmail": false,
                "complexOrdersEnable": false,
                "complexMasterServiceEid": null,
                "complexMasterServiceLid": null,
                "passportDetailsActualizationUponIssue": false
            }
        ],
        "type": "rpc",
        "tid": 16
    }

    try {
        await postRequest(`${URL_MFC}/...`, service_updating_payload);
        console.log(`  🔹 Запись по услуге "${service.title}" обновлена`);
    } catch (error) {
        console.log(`  %c❌ Ошибка при обновлении записи по услуге "${service.title}":`, 'color: red; font-weight: bold');
        console.error(error.message);
        console.log("──────────────────────────────────────────────");
        return;
    }
}

async function serviceFullCreation(service, index, total) {
    console.log(`%c🔄[${index+1} из ${total}] Обработка услуги: ${service.title}`, 'color: green; font-weight: bold');
    await service_creation_start(service);
    const result = await service_finding_data(service);
    if (!result) {
        console.log(`  ❌ Не удалось получить данные для услуги "${service.title}"`);
        return;
    }
    const [eid, lid] = result;
    servicesVIS[index].eid = eid;
    servicesVIS[index].lid = lid;
    await service_adding_branches(service, eid, lid)
    await service_updating(service, eid, lid)
    console.log(`  %c🎉 Услуга "${service.title}" успешно создана`, 'color: dodgerblue; font-weight: bold');
}

async function runAll() {
    const fullStartTime = performance.now();
    const total = services.length;

    for (let index = 0; index < total; index++){
        await serviceFullCreation(services[index], index, total)
    }
    console.log("🟢 Обновлённая информация по услугам (скопировать как объект):");
    console.log(servicesVIS)

    const fullTime = (performance.now() - fullStartTime) / 1000;
    console.log(`%c⏱️ Все услуги созданы за ${fullTime.toFixed(2)} секунд`, 'color: orange; font-weight: bold');
}

runAll();