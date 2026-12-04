import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../../contants/Color'

const More = () => {
  return (
    <View style={{justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary, flex: 1}}>
      <Text style={{color: "white"}}>More</Text>
    </View>
  )
}

export default More

const styles = StyleSheet.create({})