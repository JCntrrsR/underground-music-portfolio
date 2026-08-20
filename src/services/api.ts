import { ApiResponse, ApiError } from '../types';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
const API_VERSION = 'v1';

class ApiService {
  private baseURL: string;
  private token: string | null = null;

  constructor() {
    this.baseURL = `${API_BASE_URL}/${API_VERSION}`;
    this.token = localStorage.getItem('auth_token');
  }

  // Authentication Methods
  setAuthToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearAuthToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  // Generic HTTP Methods
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.message || 'API request failed');
      }

      return await response.json();
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // Authentication Endpoints
  async login(email: string, password: string) {
    return this.post('/auth/login', { email, password });
  }

  async register(userData: any) {
    return this.post('/auth/register', userData);
  }

  async logout() {
    const response = await this.post('/auth/logout', {});
    this.clearAuthToken();
    return response;
  }

  async refreshToken() {
    return this.post('/auth/refresh', {});
  }

  async forgotPassword(email: string) {
    return this.post('/auth/forgot-password', { email });
  }

  async resetPassword(token: string, password: string) {
    return this.post('/auth/reset-password', { token, password });
  }

  // User Endpoints
  async getCurrentUser() {
    return this.get('/users/me');
  }

  async updateProfile(data: any) {
    return this.put('/users/me', data);
  }

  async uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append('avatar', file);
    
    return this.request('/users/me/avatar', {
      method: 'POST',
      body: formData,
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
    });
  }

  // Music Endpoints
  async getTracks(params?: any) {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return this.get(`/tracks${queryString}`);
  }

  async getTrack(id: string) {
    return this.get(`/tracks/${id}`);
  }

  async uploadTrack(trackData: FormData) {
    return this.request('/tracks', {
      method: 'POST',
      body: trackData,
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
    });
  }

  async likeTrack(trackId: string) {
    return this.post(`/tracks/${trackId}/like`, {});
  }

  async playTrack(trackId: string) {
    return this.post(`/tracks/${trackId}/play`, {});
  }

  // Events Endpoints
  async getEvents(params?: any) {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return this.get(`/events${queryString}`);
  }

  async getEvent(id: string) {
    return this.get(`/events/${id}`);
  }

  async createEvent(eventData: any) {
    return this.post('/events', eventData);
  }

  async attendEvent(eventId: string) {
    return this.post(`/events/${eventId}/attend`, {});
  }

  // Comments Endpoints
  async getComments(targetType: string, targetId: string) {
    return this.get(`/comments?targetType=${targetType}&targetId=${targetId}`);
  }

  async createComment(commentData: any) {
    return this.post('/comments', commentData);
  }

  async likeComment(commentId: string) {
    return this.post(`/comments/${commentId}/like`, {});
  }

  async deleteComment(commentId: string) {
    return this.delete(`/comments/${commentId}`);
  }

  // Chat Endpoints
  async getChatRooms() {
    return this.get('/chat/rooms');
  }

  async getChatMessages(roomId: string, params?: any) {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return this.get(`/chat/rooms/${roomId}/messages${queryString}`);
  }

  async sendMessage(roomId: string, content: string, type: string = 'text') {
    return this.post(`/chat/rooms/${roomId}/messages`, { content, type });
  }

  async createChatRoom(participants: string[], type: string = 'direct') {
    return this.post('/chat/rooms', { participants, type });
  }

  // Marketplace Endpoints
  async getBeats(params?: any) {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return this.get(`/marketplace/beats${queryString}`);
  }

  async getBeat(id: string) {
    return this.get(`/marketplace/beats/${id}`);
  }

  async uploadBeat(beatData: FormData) {
    return this.request('/marketplace/beats', {
      method: 'POST',
      body: beatData,
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
    });
  }

  async purchaseBeat(beatId: string, licenseType: string) {
    return this.post(`/marketplace/beats/${beatId}/purchase`, { licenseType });
  }

  // Newsletter Endpoints
  async subscribeNewsletter(email: string, preferences?: any) {
    return this.post('/newsletter/subscribe', { email, preferences });
  }

  async unsubscribeNewsletter(email: string) {
    return this.post('/newsletter/unsubscribe', { email });
  }

  // Analytics Endpoints
  async trackEvent(eventData: any) {
    return this.post('/analytics/events', eventData);
  }

  async getUserAnalytics(userId: string, timeRange?: string) {
    const queryString = timeRange ? `?timeRange=${timeRange}` : '';
    return this.get(`/analytics/users/${userId}${queryString}`);
  }

  // Contact & Booking Endpoints
  async submitContactForm(formData: any) {
    return this.post('/contact', formData);
  }

  async submitBookingRequest(bookingData: any) {
    return this.post('/booking', bookingData);
  }

  // File Upload Endpoints
  async uploadFile(file: File, type: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    
    return this.request('/upload', {
      method: 'POST',
      body: formData,
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
    });
  }
}

export const apiService = new ApiService();
export default apiService;