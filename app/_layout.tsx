import { Stack } from 'expo-router';
import { useTheme, ThemeProvider } from '../contexts/theme-context';

function LayoutContent(){
  const { tema, carregando } = useTheme();

  if(carregando){
    return null;
  }
  
  return (
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: tema.cor2 },
          headerShadowVisible: false,
          headerTintColor: '#fff',
          animation: 'slide_from_right',
        }}>

        {/* Tela principal */}
          <Stack.Screen
            name="index"
            options={{
              title: ' ',
              headerShown: false
            }}/>

        {/* Nova tarefa */}
          <Stack.Screen
            name="nova-tarefa"
            options={{
              title: 'Nova Tarefa',
            }}/>

        {/* Menu */}
          <Stack.Screen
            name="menu"
            options={{
              title: ' ',
            }}/>

      </Stack>
  );
}

export default function RootLayout() {
    return (
      <ThemeProvider>
        <LayoutContent />
      </ThemeProvider>
    );
}