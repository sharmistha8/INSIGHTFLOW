import api from './api';
export async function createForecast(datasetId, horizon = 30) { return (await api.post(`/api/v1/datasets/${datasetId}/forecast`, { horizon_days: horizon })).data; }
