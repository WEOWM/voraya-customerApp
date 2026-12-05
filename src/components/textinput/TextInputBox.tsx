import React, { useState } from 'react'
import { StyleSheet, TextInput, TextInputProps } from 'react-native'
import { Fonts } from '../../asset/fonts'

const TextInputBox = ({ style, onFocus, onBlur, ...rest }: TextInputProps) => {
  const [focused, setFocused] = useState(false)

  return (
    <TextInput
      placeholderTextColor="#9AA4B8"
      style={[styles.container, focused && styles.focused, style]}
      onFocus={e => { setFocused(true); onFocus?.(e) }}
      onBlur={e => { setFocused(false); onBlur?.(e) }}
      {...rest}
    />
  )
}

export default TextInputBox

const styles = StyleSheet.create({
  container: {
    height: 50,
    paddingHorizontal: 16,
    paddingVertical: 0,
    borderWidth: 1,
    borderColor: '#DDE3EF',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    fontFamily: Fonts.InterRegular,
    fontSize: 14,
    color: '#14213D',
  },
  focused: {
    borderColor: '#FFC107',
  },
})