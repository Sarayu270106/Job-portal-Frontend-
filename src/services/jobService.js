import API from './authService'

export const jobService = {
  async getJobs(params = {}) {
    const { data } = await API.get('/jobs', { params })
    return data // { jobs, total, page }
  },

  async getJob(id) {
    const { data } = await API.get(`/jobs/${id}`)
    return data
  },

  async createJob(payload) {
    const { data } = await API.post('/jobs', payload)
    return data
  },

  async updateJob(id, payload) {
    const { data } = await API.put(`/jobs/${id}`, payload)
    return data
  },

  async deleteJob(id) {
    const { data } = await API.delete(`/jobs/${id}`)
    return data
  },

  async getMyJobs() {
    const { data } = await API.get('/jobs/my')
    return data
  },
}