import API from './authService'

export const userService = {
  async getAllUsers() {
    const { data } = await API.get('/users')
    return data
  },

  async updateProfile(payload) {
    const { data } = await API.put('/users/profile', payload)
    return data
  },

  async deleteUser(id) {
    const { data } = await API.delete(`/users/${id}`)
    return data
  },
}