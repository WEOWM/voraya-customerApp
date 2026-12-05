import { StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { AppIcon } from '../../asset/svg/Svg'
import { Colors } from '../../contants/Color'

const Splash = ({ navigation }: any) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('signup')
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigation])

  return (
    <View style={styles.splash}>
      <AppIcon width={100} height={100} backgroundColor={Colors.primary} />
    </View>
  )
}

export default Splash

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
})