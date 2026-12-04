import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../../contants/Color'

const Home = () => {
  return (
    <View style={styles.layout}>
      <Text style={{color: "white"}}>Home</Text>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent:"center",
    alignItems: 'center',
    
  }
})