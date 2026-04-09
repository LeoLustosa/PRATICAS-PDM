import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importando as Telas e Componentes
import IconButton from './components/IconButton';
import DespesaRecentes from './screens/DespesaRecentes';
import GerenciarDespesa from './screens/GerenciarDespesa';
import TodasDespesas from './screens/TodasDespesas';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Função que cria as Abas Inferiores (Bottom Tabs)
function BottonTabScreen({ navigation }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerRight: () => (
          <IconButton
            icon="add"
            size={24}
            color="black"
            onPress={() => navigation.navigate('GerenciarDespesa')}
          />
        ),
      }}
    >
      <Tab.Screen 
        name="DespesasRecentes" 
        component={DespesaRecentes}
        options={{
          title: 'Despesas Recentes',
          tabBarLabel: 'Recentes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass" size={size} color={color} />
          ),
          tabBarLabelStyle: { fontSize: 12 }
        }}
      />
      <Tab.Screen 
        name="TodasDespesas" 
        component={TodasDespesas}
        options={{
          title: 'Todas as Despesas',
          tabBarLabel: 'Todas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={size} color={color} />
          ),
          tabBarLabelStyle: { fontSize: 12 }
        }}
      />
    </Tab.Navigator>
  );
}

// Função Principal que empilha as telas (Stack)
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Despesas" 
          component={BottonTabScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="GerenciarDespesa" 
          component={GerenciarDespesa} 
          options={{ title: 'Gerenciar Despesa' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}