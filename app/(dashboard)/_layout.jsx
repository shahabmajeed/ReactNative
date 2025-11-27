import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Stack, Tabs, useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { FontAwesome, Ionicons } from '@expo/vector-icons'
import UserOnly from '../../components/auth/UserOnly'


const _layout = () => {

  return (
      <UserOnly>
        <Tabs
        screenOptions={{ 
            tabBarStyle: {
                backgroundColor: "#2e569b"
            },
            tabBarActiveTintColor: "#fff",
            tabBarInactiveTintColor: "rgba(255, 255, 255, 0.69)",
            headerStyle: {backgroundColor: "#2e569b"},
            headerTintColor: "#fff",
        }}
        >
            <Tabs.Screen  name='main' options={{ title: "Home", tabBarIcon: ({focused})=> (
                <Ionicons name={focused? 'home' : 'home-outline'} size={24} color={focused? '#fff' : '#ffffffa2'} />
            )}}/>
            <Tabs.Screen name='create' options={{ title: "Create", headerShown: false , tabBarIcon: ({focused})=> (
                <Ionicons name={focused? 'create' : 'create-outline'} size={24} color={focused? '#fff' : '#ffffffa2'} />
            )}}/>
            <Tabs.Screen name='profile' options={{ title: "Profile", headerShown: false, tabBarIcon: ({focused})=> (
                <Ionicons name={focused? 'person-circle' : 'person-circle-outline'} size={24} color={focused? '#fff' : '#ffffffa2'} />
            )}}/>
            <Tabs.Screen name='setting' options={{ title: "Setting", headerShown: false , tabBarIcon: ({focused})=> (
                <Ionicons name={focused? 'settings' : 'settings-outline'} size={24} color={focused? '#fff' : '#ffffffa2'} />
            )}}/>
            <Tabs.Screen name='blogs/[id]' options= {{title: "", href: null}}/>
        </Tabs>
    </UserOnly>
  )
}

export default _layout

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: 'white',
  }
})