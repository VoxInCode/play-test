import { useState, useEffect } from "react";
import { userService } from "../services/userService";
import type { User } from "../services/mockData";

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (error) {
      console.error("Error loading users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      await userService.deleteUser(id);
      loadUsers();
    }
  };

  if (loading) {
    return <div data-testid="loading">Cargando usuarios...</div>;
  }

  return (
    <div className="user-list" data-testid="user-list">
      <h2>Lista de Usuarios</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} data-testid={`user-row-${user.id}`}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span className={`role-badge ${user.role}`}>{user.role}</span>
              </td>
              <td>
                <button
                  onClick={() => setSelectedUser(user)}
                  data-testid={`view-user-${user.id}`}
                >
                  Ver
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  data-testid={`delete-user-${user.id}`}
                  className="delete-btn"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedUser && (
        <div className="user-detail" data-testid="user-detail">
          <h3>Detalle del Usuario</h3>
          <p>
            <strong>ID:</strong> {selectedUser.id}
          </p>
          <p>
            <strong>Nombre:</strong> {selectedUser.name}
          </p>
          <p>
            <strong>Email:</strong> {selectedUser.email}
          </p>
          <p>
            <strong>Rol:</strong> {selectedUser.role}
          </p>
          <button onClick={() => setSelectedUser(null)}>Cerrar</button>
        </div>
      )}
    </div>
  );
}
