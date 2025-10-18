import { Redirect } from 'expo-router';

export default function Index() {
  // Redirige a la página de login
  return <Redirect href="/login" />;
}