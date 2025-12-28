import axiosInstance from "@/utils/axiosInstance";
import type { ApiResponse } from "@/types/api.types";
import type {
  OrderResource,
  OrderCreateRequest,
  OrderCreateResponse,
  OrderUpdateRequest,
  PaymentInitiationResponse,
  OrderNoteCreateRequest,
  OrderListParams
} from "@/types/order.types";

export interface OrderCollection {
  data: OrderResource[];
  pagination: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
  };
}

export const orderService = {
  async getOrders(params: OrderListParams = {}): Promise<OrderCollection> {
    try {
      const response = await axiosInstance.get<ApiResponse<OrderCollection>>("/orders", { params });
      return response.data.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return { data: [], pagination: { total: 0, per_page: 25, current_page: 1, last_page: 1 } };
      }
      throw error;
    }
  },

  async getOrder(idOrCode: string | number): Promise<OrderCreateResponse> {
    const response = await axiosInstance.get<ApiResponse<OrderCreateResponse>>(`/orders/${idOrCode}`);
    return response.data.data;
  },

  async createOrder(data: OrderCreateRequest): Promise<OrderCreateResponse> {
    const response = await axiosInstance.post<ApiResponse<OrderCreateResponse>>("/orders", data);
    return response.data.data;
  },

  async updateOrder(idOrCode: string | number, data: OrderUpdateRequest): Promise<PaymentInitiationResponse> {
    const response = await axiosInstance.put<ApiResponse<PaymentInitiationResponse>>(`/orders/${idOrCode}`, data);
    return response.data.data;
  },

  async createOrderNote(data: OrderNoteCreateRequest): Promise<{ id: number }> {
    const response = await axiosInstance.post<ApiResponse<{ id: number }>>("/order-notes", data);
    return response.data.data;
  }
};
