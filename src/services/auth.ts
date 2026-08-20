import { User } from '../types';
import apiService from './api';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

class AuthService {
  private listeners: ((state: AuthState) => void)[] = [];
  private state: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  };

  constructor() {
    this.initializeAuth();
  }

  // Initialize authentication state
  private async initializeAuth() {
    const token = localStorage.getItem('auth_token');
    
    if (token) {
      try {
        apiService.setAuthToken(token);
        const response = await apiService.getCurrentUser();
        
        if (response.success) {
          this.setState({
            user: response.data as User,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } else {
          this.clearAuth();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        this.clearAuth();
      }
    } else {
      this.setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  }

  // State management
  private setState(newState: Partial<AuthState>) {
    this.state = { ...this.state, ...newState };
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.state));
  }

  // Subscribe to auth state changes
  subscribe(listener: (state: AuthState) => void) {
    this.listeners.push(listener);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Get current state
  getState(): AuthState {
    return this.state;
  }

  // Authentication methods
  async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    this.setState({ isLoading: true, error: null });

    try {
      const response = await apiService.login(email, password);
      
      if (response.success && response.data) {
        const { user, token } = response.data as any;
        
        apiService.setAuthToken(token);
        this.setState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });

        return { success: true };
      } else {
        this.setState({
          isLoading: false,
          error: response.message || 'Login failed',
        });
        return { success: false, error: response.message };
      }
    } catch (error: any) {
      this.setState({
        isLoading: false,
        error: error.message || 'Login failed',
      });
      return { success: false, error: error.message };
    }
  }

  async register(userData: {
    email: string;
    password: string;
    username: string;
    displayName: string;
  }): Promise<{ success: boolean; error?: string }> {
    this.setState({ isLoading: true, error: null });

    try {
      const response = await apiService.register(userData);
      
      if (response.success && response.data) {
        const { user, token } = response.data as any;
        
        apiService.setAuthToken(token);
        this.setState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });

        return { success: true };
      } else {
        this.setState({
          isLoading: false,
          error: response.message || 'Registration failed',
        });
        return { success: false, error: response.message };
      }
    } catch (error: any) {
      this.setState({
        isLoading: false,
        error: error.message || 'Registration failed',
      });
      return { success: false, error: error.message };
    }
  }

  async logout(): Promise<void> {
    try {
      await apiService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearAuth();
    }
  }

  private clearAuth() {
    apiService.clearAuthToken();
    this.setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  }

  async updateProfile(data: Partial<User>): Promise<{ success: boolean; error?: string }> {
    if (!this.state.user) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await apiService.updateProfile(data);
      
      if (response.success) {
        this.setState({
          user: { ...this.state.user, ...response.data },
        });
        return { success: true };
      } else {
        return { success: false, error: response.message };
      }
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  async uploadAvatar(file: File): Promise<{ success: boolean; error?: string; url?: string }> {
    if (!this.state.user) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await apiService.uploadAvatar(file);
      
      if (response.success) {
        const avatarUrl = response.data as string;
        this.setState({
          user: { ...this.state.user, avatar: avatarUrl },
        });
        return { success: true, url: avatarUrl };
      } else {
        return { success: false, error: response.message };
      }
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  async forgotPassword(email: string): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await apiService.forgotPassword(email);
      return { success: response.success, error: response.message };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  async resetPassword(token: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await apiService.resetPassword(token, password);
      return { success: response.success, error: response.message };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Utility methods
  isLoggedIn(): boolean {
    return this.state.isAuthenticated;
  }

  getCurrentUser(): User | null {
    return this.state.user;
  }

  hasRole(role: string): boolean {
    return this.state.user?.role === role;
  }

  hasPermission(permission: string): boolean {
    // Implement permission checking logic based on user role
    const user = this.state.user;
    if (!user) return false;

    const permissions: Record<string, string[]> = {
      admin: ['*'],
      artist: ['upload_music', 'create_events', 'manage_profile'],
      producer: ['upload_beats', 'sell_beats', 'collaborate'],
      fan: ['comment', 'like', 'purchase'],
    };

    const userPermissions = permissions[user.role] || [];
    return userPermissions.includes('*') || userPermissions.includes(permission);
  }
}

export const authService = new AuthService();
export default authService;