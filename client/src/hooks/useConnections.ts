import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchConnections, createConnection, deleteConnection } from '@/api/connections';

export function useConnections() {
  return useQuery({ queryKey: ['connections'], queryFn: fetchConnections });
}

export function useConnectionMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['connections'] });

  const create = useMutation({ mutationFn: createConnection, onSuccess: invalidate });
  const remove = useMutation({ mutationFn: deleteConnection, onSuccess: invalidate });

  return { create, remove };
}