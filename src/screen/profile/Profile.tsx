import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../../contants/Color'

const Profile = () => {
  return (
      <View style={{justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary, flex: 1}}>
      <Text style={{color: "white"}}>Profile</Text>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({})