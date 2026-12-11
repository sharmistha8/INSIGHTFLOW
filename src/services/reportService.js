import api from './api';
export async function createReport(datasetId, format = 'pdf') { return (await api.post(`/api/v1/datasets/${datasetId}/reports`, { format })).data; }
