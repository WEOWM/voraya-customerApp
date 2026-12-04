import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../../contants/Color'

const Chat = () => {
  return (
    <View style={{justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary, flex: 1}}>
      <Text style={{color: 'white'}}>Chat</Text>
    </View>
  )
}

export default Chat

const styles = StyleSheet.create({})