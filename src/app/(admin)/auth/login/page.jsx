'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { userSchema } from '@/lib/validation';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import FormInput from '@/components/Form/FormInput';
import FormButton from '@/components/Button/FormButton';
import toast from 'react-hot-toast';


export default function LoginPage() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userSchema),
  });

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading,setLoading] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };


  const onSubmit = async (formData) => {
    setLoading(true);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await res.json();

    if (res.ok) {
      router.push('/admin/dashboard');
    } else {
      toast.error(data.message)
    }
    setLoading(false)
  };

  return (
    <div className="max-w-md min-h-[100vh] flex items-center justify-center flex-col mx-auto p-6">
      <h1 className="text-2xl mb-4 uppercase">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
        <FormInput
          control={control}
          name="userName"
          placeholder="Enter username"
          leftIcon={<User className="w-5 h-5" />}
          isRequired
        />
        <FormInput
          control={control}
          name="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter password"
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          rightIconOnClick={togglePasswordVisibility}
          isRequired
        />
        <FormButton
          type='submit'
          title='Submit'
          loading={loading}
        />
      </form>
    </div>
  );
}
