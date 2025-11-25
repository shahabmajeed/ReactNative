import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemeView from '../../components/ThemeView'
import ThemeText from '../../components/ThemeText'
import { useUser } from '../../hooks/useUser'
import ThemeButton from '../../components/ThemeButton'
import { Ionicons } from '@expo/vector-icons'

const setting = () => {

    const {logout} = useUser()

  return (
    <ThemeView safe={true}>
      <ThemeButton onPress={logout} style={styles.settingOptions}>
        <Ionicons name="power-outline" size={24} color="#f00" style={styles.iconSpace} />
        <ThemeText>Log out</ThemeText>
      </ThemeButton>
    </ThemeView>
  )
}

export default setting

const styles = StyleSheet.create({
    settingOptions: {
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 0,
        backgroundColor: "#ccc",
        display: "flex"
    },
    iconSpace: {
        marginRight: 10
    }
})