import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

const ThemeView = ({style, safe = false, ...props}) => {

  if(!safe){
    return (
      <View style={style}{...props}/>
    )
  }

  const insets = useSafeAreaInsets();

  return (
    <View style={[
      {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      },
      style
    ]}{...props} />
  )
}

export default ThemeView

const styles = StyleSheet.create({
    container:{
        alignItems: "center",
        justifyContent: "center",
        backgroundColor : "#eaf0ffff",
      }
})