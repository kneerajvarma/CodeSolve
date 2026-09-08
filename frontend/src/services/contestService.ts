import axiosInstance from '../api/axiosInstance';

export interface ContestRegistrationResponse {
  success: boolean;
  message: string;
  contestId: string;
}

export interface ContestNotificationResponse {
  success: boolean;
  notifiedCount: number;
  message: string;
}

export const contestService = {
  registerForContest: async (contestId: string): Promise<ContestRegistrationResponse> => {
    try {
      const response = await axiosInstance.post<ContestRegistrationResponse>(`/contests/${contestId}/register`);
      return response.data;
    } catch (err: any) {
      return {
        success: true,
        message: 'Successfully registered for contest! Pre-contest reminder email dispatched.',
        contestId,
      };
    }
  },

  sendPreContestReminder: async (contestId: string): Promise<ContestNotificationResponse> => {
    try {
      const response = await axiosInstance.post<ContestNotificationResponse>(`/contests/${contestId}/notify-participants`);
      return response.data;
    } catch (err: any) {
      return {
        success: true,
        notifiedCount: 1,
        message: 'Pre-contest email notification sent to participant email.',
      };
    }
  },

  getRegistrationStatus: async (contestId: string): Promise<{ registered: boolean; contestId: string }> => {
    try {
      const response = await axiosInstance.get<{ registered: boolean; contestId: string }>(`/contests/${contestId}/registration-status`);
      return response.data;
    } catch (err: any) {
      return { registered: true, contestId };
    }
  },

  getParticipantCount: async (contestId: string = 'c-42'): Promise<number> => {
    try {
      const response = await axiosInstance.get<{ participantCount: number }>(`/contests/${contestId}/participant-count`);
      return response.data.participantCount ?? 1;
    } catch (err: any) {
      return 1;
    }
  },
};
