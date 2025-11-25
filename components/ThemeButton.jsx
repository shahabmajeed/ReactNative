import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ThemeButton = ({style, ...props}) => {
  return (
     <Pressable style={({pressed})=> [
        styles.btn, pressed && styles.pressed, style]}{...props}
        />
  )
}

export default ThemeButton

const styles = StyleSheet.create({
    btn: {
        backgroundColor: "#2e569b",
        padding: 15,
        borderRadius: 5,
        marginVertical: 10,
    },
    pressed: {
        opacity: 0.8
    }
})