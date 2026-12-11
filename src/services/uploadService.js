import api from './api';
export async function uploadDataset(file, onUploadProgress) { const data = new FormData(); data.append('file', file); return (await api.post('/api/v1/datasets/upload', data, { onUploadProgress })).data; }
export async function preprocessDataset(datasetId, options = {}) { return (await api.post(`/api/v1/datasets/${datasetId}/preprocess`, options)).data; }
