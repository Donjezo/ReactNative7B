import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

function MainScreen({ navigation }) {
  return (
    <View  >
      <Text >
        Hello from Main screen!
      </Text>

      <Button
        title="Go to Donje Screen"
        onPress={() => navigation.navigate('Donje')}
      />
    </View>
  );
}



export default MainScreen;