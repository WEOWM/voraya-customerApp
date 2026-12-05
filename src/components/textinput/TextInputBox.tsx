import { StyleProp, StyleSheet, TextInput, TextInputProps, TextStyle } from 'react-native'
import React from 'react'
import { dgl } from '../../utils/Responsive'
import { Colors } from '../../contants/Color'
import { Fonts } from '../../asset/fonts'

interface TextInputBoxProps extends TextInputProps {
  style?: StyleProp<TextStyle>
}

const TextInputBox = ({ style, ...rest }: TextInputBoxProps) => {
  return (
    <TextInput
  
      style={[styles.container, style]}
      {...rest}
    />
  )
}

export default TextInputBox

const styles = StyleSheet.create({
  container: {
    paddingVertical: dgl * 0.02,
    paddingHorizontal: dgl * 0.02,
    borderWidth: 1,
    borderColor: Colors.yellow,
    borderRadius: dgl * 0.018,
    fontFamily: Fonts.InterRegular,
    fontSize: 14,
    color: Colors.white
  },
})