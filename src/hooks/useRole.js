import useAuthStore from '../store/authStore';

export default function useRole() {
  const role = useAuthStore((s) => s.role);
  const hasRole = (...roles) => roles.includes(role);
  return { role, hasRole };
}
