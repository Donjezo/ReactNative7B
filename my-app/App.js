import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';





import MainScreen from './screens/MainScreen';
import DonjeScreen from './screens/DonjeScreen';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
      initialRouteName='Main'>

      <Stack.Screen 
        name="Main"
        component={MainScreen}
      
        
      />
       <Stack.Screen 
        name="Donje"
        component={DonjeScreen}
      
      />

      </Stack.Navigator >
      
    </NavigationContainer>
  );
}

