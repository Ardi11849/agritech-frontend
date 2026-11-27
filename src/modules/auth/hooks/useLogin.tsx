"use client"
import { post, updateToken, type ApiResponse } from "@/modules/core/api/axios";
import { setAuthCookiesAction } from "@/modules/auth/actions/auth.actions";
import { extractErrorMessage } from "@/modules/core/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";

type LoginApiResponse = ApiResponse<{
  token: string;
  user?: unknown;
}>;

export const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const router = useRouter();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    async function handleSubmit(e?: React.FormEvent<HTMLFormElement>) {
        if (e) e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const response = await post<LoginApiResponse>('/api/v1/auth/login', {
                username: formData.username,
                password: formData.password
            });

            if (response.status === 200 && response.data?.token) {
                updateToken(response.data.token);
                await setAuthCookiesAction(response.data.token);
                if (typeof window !== "undefined") {
                    const params = new URLSearchParams(window.location.search);
                    const returnUrl = params.get('redirect');
                    router.push(returnUrl ? decodeURIComponent(returnUrl) : '/dashboard');
                } else {
                    router.push('/dashboard');
                }
            } else if (response.status === 401) {
                throw new Error(response.message || 'Invalid username or password');
            } else {
                throw new Error(response.message || 'Login failed');
            }
        } catch (err: unknown) {
            setError(extractErrorMessage(err, 'An error occurred during login'));
        } finally {
            setIsLoading(false);
        }
    }

    return {
        isLoading,
        error,
        formData,
        handleInputChange,
        handleSubmit
    }
}
