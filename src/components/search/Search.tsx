import { Pressable, StyleSheet, TextInput, TextInputProps, View } from 'react-native'
import React from 'react'
import { Colors } from '../../contants/Color'
import { Fonts } from '../../asset/fonts'
import { SearchIcon, FilterIcon } from '../../asset/svg/Svg'
import { dgl } from '../../utils/Responsive'

interface SearchProps extends TextInputProps {
  onFilterPress?: () => void
}

const Search = ({
  placeholder = 'What do you need help with?',
  onFilterPress,
  style,
  ...rest
}: SearchProps) => {
  return (
    <View style={styles.container}>
      <SearchIcon />

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#8A94A6"
        style={[styles.input, style]}
        {...rest}
      />

      <Pressable style={styles.filter} onPress={onFilterPress}>
        <FilterIcon />
      </Pressable>
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    paddingLeft: 18,
    paddingRight: 7,
     borderRadius: dgl * 0.018,
    backgroundColor: Colors.white,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    paddingVertical: 0,
    fontFamily: Fonts.InterRegular,
    fontSize: 15,
    color: '#14213D',
  },
  filter: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
})