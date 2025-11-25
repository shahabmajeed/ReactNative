import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link, Stack } from 'expo-router';


const about = () => {
  return (
    <View style={styles.container}>
      <Text>About</Text>
      <Link href="/">Back to Home</Link>
    </View>
  )
}

export default about

const styles = StyleSheet.create({
     container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: "center"
  }
})