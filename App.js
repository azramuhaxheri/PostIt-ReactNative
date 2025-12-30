import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { PostsProvider } from './src/context/PostsContext';

export default function App() {
  return (
    <PostsProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </PostsProvider>
  );
}
