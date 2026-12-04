import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import React from 'react'
import { dgl } from '../../utils/Responsive'
import { Colors } from '../../contants/Color'

interface RoundProps {
  children?: React.ReactNode
  size?: number           
  color?: string
  style?: StyleProp<ViewStyle>
}

const Round = ({ children, size = 5, color = Colors.darkBlue, style }: RoundProps) => {
  return (
    <View
      style={[
        styles.round,
      {
          width: dgl * 0.04,
          height: dgl * 0.04,
          borderRadius: (dgl * size) / 2,
          backgroundColor: color,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}

export default Round

const styles = StyleSheet.create({
  round: {
    justifyContent: 'center',
    alignItems: 'center',
    // borderWidth: dgl * 0.02,
    // borderColor: '#2C4478'
  },
})