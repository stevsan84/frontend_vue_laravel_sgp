import Api from '../services/api.service';
import { ability } from '../ability';

export async function fetchUser() {
  const api = Api(); // ✅ ahora Api() sí envía token correctamente
  const { data } = await api.get('/v1/auth/profile');

  // ✅ actualizar permisos en CASL
  ability.update(
    data.permissions.map(p => ({ action: p, subject: 'all' }))
  );

  return data.user;
}
