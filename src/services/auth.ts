import AsyncStorage from '@react-native-async-storage/async-storage';

export const sendPasswordResetEmail = async (email: string) => {
  try {
    // Validar formato de email
    if (!email || !email.includes('@')) {
      throw new Error('El correo electrónico no es válido');
    }

    // Verificar si el usuario existe
    const usersJson = await AsyncStorage.getItem('@users');
    const users = usersJson ? JSON.parse(usersJson) : {};
    
    if (!users[email]) {
      throw new Error('No existe una cuenta con este correo electrónico');
    }

    // En un sistema real, aquí enviarías un correo.
    // Por ahora, simularemos que el correo fue enviado
    console.log('Simulando envío de correo a:', email);
    
    // Guardamos un código temporal (en un sistema real esto sería más seguro)
    const resetCode = Math.random().toString(36).substr(2, 6);
    const resetRequests = await AsyncStorage.getItem('@resetRequests') || '{}';
    const requests = JSON.parse(resetRequests);
    
    requests[email] = {
      code: resetCode,
      timestamp: new Date().getTime()
    };
    
    await AsyncStorage.setItem('@resetRequests', JSON.stringify(requests));
    console.log('Código de recuperación generado:', resetCode);
    
    return { 
      success: true,
      message: 'Se ha enviado un código de recuperación a tu correo'
    };
  } catch (error: any) {
    console.error('Error en reset password:', error);
    throw new Error(error.message || 'Error al procesar la solicitud');
  }
};