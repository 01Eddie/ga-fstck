import api from "../lib/api";

export async function updateUser(id: number, userData: any) {
    const { data } = await api.put(`/users/${id}`, userData);
    return data;
  }