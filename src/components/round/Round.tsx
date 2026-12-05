import { StyleProp, StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native'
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
    <TouchableOpacity
      style={[
        styles.round,
      {
          width: dgl * 0.044,
          height: dgl * 0.044,
          borderRadius: (dgl * size) / 2,
          backgroundColor: color,
          borderColor: Colors.secondary,
          borderWidth: 2
        },
        style,
      ]}
    >
      {children}
    </TouchableOpacity>
  )
}

export default Round

const styles = StyleSheet.create({
  round: {
    justifyContent: 'center',
    alignItems: 'center',

  },
})