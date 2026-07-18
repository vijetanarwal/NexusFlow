import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  fetchWorkflows,
  createWorkflow,
  pauseWorkflow,
  resumeWorkflow,
  duplicateWorkflow,
  deleteWorkflow,
  executeWorkflow,
} from '@/api/workflows';

export function useWorkflows() {
  return useQuery({ queryKey: ['workflows'], queryFn: fetchWorkflows, refetchInterval: 5000 });
}

export function useWorkflowMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['workflows'] });

  const create = useMutation({ mutationFn: createWorkflow, onSuccess: invalidate });
  const pause = useMutation({ mutationFn: pauseWorkflow, onSuccess: invalidate });
  const resume = useMutation({ mutationFn: resumeWorkflow, onSuccess: invalidate });
  const duplicate = useMutation({ mutationFn: duplicateWorkflow, onSuccess: invalidate });
  const remove = useMutation({ mutationFn: deleteWorkflow, onSuccess: invalidate });
  const execute = useMutation({ mutationFn: executeWorkflow });

  return { create, pause, resume, duplicate, remove, execute };
}