import api from './api';
export async function analyzeDataset(datasetId, options = {}) { return (await api.post(`/api/v1/datasets/${datasetId}/analysis`, options)).data; }
export async function getVisualizationData(datasetId, chart = 'revenue') { return (await api.get(`/api/v1/datasets/${datasetId}/visualizations/${chart}`)).data; }
export async function getRecommendations(datasetId) { return (await api.get(`/api/v1/datasets/${datasetId}/recommendations`)).data; }
export async function getAgentStatus(runId) { return (await api.get(`/api/v1/agents/runs/${runId}`)).data; }
