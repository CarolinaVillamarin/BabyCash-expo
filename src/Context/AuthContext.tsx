import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

// Definir el tipo para el usuario
type User = {
  id: string;
  email: string;
  role: 'administrador' | 'usuario';
  // Agrega más campos según necesites
};

// Definir el tipo para el contexto
type AuthContextType = {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
};

// Crear el contexto
const AuthContext = createContext<AuthContextType | null>(null);

// Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

// Proveedor del contexto
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Verificar si hay una sesión guardada al iniciar la app
  useEffect(() => {
    const loadStoredUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('@user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.error('Error al cargar usuario:', err);
      } finally {
        setLoading(false);
      }
    };

    loadStoredUser();
  }, []);

  // Función de login
  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      // Aquí deberías hacer la llamada a tu API de autenticación
      // Este es un ejemplo simulado
      if (email && password) {
        // Simular llamada a API
        const mockUser: User = {
          id: '1',
          email: email,
          role: email.includes('admin') ? 'administrador' : 'usuario',
        };

        // Guardar en AsyncStorage
        await AsyncStorage.setItem('@user', JSON.stringify(mockUser));
        setUser(mockUser);

        // Redirigir según el rol
        if (mockUser.role === 'administrador') {
          router.replace('/(tabs)');
        } else {
          router.replace('/(tabs)');
        }
      } else {
        throw new Error('Email y contraseña son requeridos');
      }
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Función de logout
  const logout = async () => {
    try {
      setLoading(true);
      await AsyncStorage.removeItem('@user');
      setUser(null);
      router.replace('/');
    } catch (err: any) {
      setError(err.message || 'Error al cerrar sesión');
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;