import { Tabs } from 'expo-router';
import React from 'react';
import { Image } from 'react-native'; // needed for custom icon
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // Tab bar colors
        tabBarActiveTintColor: "#c44da3",
        tabBarInactiveTintColor: "#6c6f78",
        // Tab bar background and style
        tabBarStyle: {
          backgroundColor: "#0a0f1a",
          borderTopWidth: 0,
          elevation: 0,
          height: 60,
        },
        headerShown: true,
        tabBarButton: HapticTab,
        headerStyle: {
          justifyContent: 'center',
          backgroundColor: "#0a0f1a",
        },
        headerTitleStyle: {
          color: 'white',
          fontSize: 30,
        },
        headerTitleAlign: 'center',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'RECORD',
          tabBarIcon: ({ color, focused }) => (
            <Image
              source={require('../../assets/images/microphone.jpg')}
              style={{
                width: 28,
                height: 28,
                tintColor: color,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Echo"
        options={{
          title: 'Echo EFFECT',
          tabBarIcon: ({ color, focused }) => (
            <Image
              source={require('../../assets/images/echo.png')}
              style={{
                width: 28,
                height: 28,
                tintColor: color,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}