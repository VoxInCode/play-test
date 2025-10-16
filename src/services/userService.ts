import { users } from "./mockData";
import type { User } from "./mockData";

// Simula delay de red
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const userService = {
  // Obtener todos los usuarios
  async getUsers(): Promise<User[]> {
    await delay(300);
    return [...users];
  },

  // Obtener usuario por ID
  async getUserById(id: number): Promise<User | undefined> {
    await delay(200);
    return users.find((user) => user.id === id);
  },

  // Crear nuevo usuario
  async createUser(userData: Omit<User, "id">): Promise<User> {
    await delay(400);
    const newUser: User = {
      id: users.length + 1,
      ...userData,
    };
    users.push(newUser);
    return newUser;
  },

  // Actualizar usuario
  async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
    await delay(300);
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return null;

    users[index] = { ...users[index], ...userData };
    return users[index];
  },

  // Eliminar usuario
  async deleteUser(id: number): Promise<boolean> {
    await delay(300);
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  },
};
