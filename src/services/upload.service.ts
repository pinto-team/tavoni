import axiosInstance from "@/utils/axiosInstance";
import type { ApiResponse } from "@/types/api.types";

export interface UploadResource {
  id: number;
  url: string;
  main_url: string;
  mime_type: string;
  size: number;
}

export const uploadService = {
  async uploadFile(file: File, priority?: number): Promise<UploadResource> {
    const formData = new FormData();
    formData.append("file", file);
    if (priority !== undefined) {
      formData.append("priority", priority.toString());
    }

    const response = await axiosInstance.post<ApiResponse<UploadResource>>(
      "/uploads",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" }
      }
    );
    return response.data.data;
  }
};
