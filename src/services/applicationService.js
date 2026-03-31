import API from './authService'

export const applicationService = {
  async apply(jobId, payload) {
    const { data } = await API.post(`/applications/${jobId}`, payload)
    return data
  },

  async getMyApplications() {
    const { data } = await API.get('/applications/my')
    return data
  },

  async getApplicationsForJob(jobId) {
    const { data } = await API.get(`/applications/job/${jobId}`)
    return data
  },

  async updateStatus(applicationId, status) {
    const { data } = await API.put(`/applications/${applicationId}/status`, { status })
    return data
  },
}