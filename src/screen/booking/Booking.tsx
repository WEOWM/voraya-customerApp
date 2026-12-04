import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../../contants/Color'

const Booking = () => {
  return (
   <View style={{justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary, flex: 1}}>
      <Text style={{color: 'white'}}>Booking</Text>
    </View>
  )
}

export default Booking

const styles = StyleSheet.create({})