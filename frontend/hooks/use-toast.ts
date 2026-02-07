import { toast } from 'sonner';

export const useToast = () => {
  return {
    toast: toast,
    toastSuccess: (message: string) => toast.success(message),
    toastError: (message: string) => toast.error(message),
    toastInfo: (message: string) => toast(message),
    toastWarning: (message: string) => toast(message, { 
      style: { 
        border: '1px solid #fbbf24', 
        backgroundColor: '#fef3c7' 
      } 
    }),
  };
};

export default useToast;