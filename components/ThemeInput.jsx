import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'

const ThemeInput = ({style, ...props}) => {
  return (
    <TextInput style={
        [styles.input, style]
    }{...props}></TextInput>
  )
}

export default ThemeInput

const styles = StyleSheet.create({
    input: {
        padding: 15,
        borderRadius: 6,
        backgroundColor: "rgba(243, 250, 255, 1)",
        fontSize: 16,
        borderColor: "#2e569b",
        borderWidth: 1
    }
})