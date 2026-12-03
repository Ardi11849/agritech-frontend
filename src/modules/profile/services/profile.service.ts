import { get, put, ApiResponse } from '@/modules/core/api/axios';
import {
  UserProfile,
  UpdateProfilePayload,
  ChangePasswordPayload,
} from '../types';

export const profileService = {
  getMyProfile: async (): Promise<ApiResponse<UserProfile>> => {
    return get<ApiResponse<UserProfile>>('/api/v1/masters/users/profile');
  },

  updateMyProfile: async (
    payload: UpdateProfilePayload
  ): Promise<ApiResponse<UserProfile>> => {
    return put<ApiResponse<UserProfile>>(
      '/api/v1/masters/users/profile',
      payload as unknown as Record<string, unknown>
    );
  },

  changeMyPassword: async (
    payload: ChangePasswordPayload
  ): Promise<ApiResponse<null>> => {
    return put<ApiResponse<null>>(
      '/api/v1/masters/users/profile/password',
      payload as unknown as Record<string, unknown>
    );
  },
};
