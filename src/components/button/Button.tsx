import { ActivityIndicator, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import AppText from '../text/AppText'

type ButtonVariant = 'primary' | 'dark'

interface ButtonProps {
  title: string
  onPress?: () => void
  variant?: ButtonVariant
  rightIcon?: React.ReactNode
  loading?: boolean
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

const Button = ({
  title,
  onPress,
  variant = 'primary',
  rightIcon,
  loading = false,
  disabled = false,
  style,
}: ButtonProps) => {
  const colors = variant === 'primary' ? ['#FFD95A', '#FFB300'] : ['#14213D', '#14213D']
  const textColor = variant === 'primary' ? '#14213D' : '#FFFFFF'

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.shadow,
        variant === 'primary' && styles.glow,
        pressed && { opacity: 0.88 },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <>
            <AppText font="InterSemiBold" color={textColor} style={styles.text}>
              {title}
            </AppText>
            {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
          </>
        )}
      </LinearGradient>
    </Pressable>
  )
}

export default Button

const styles = StyleSheet.create({
  shadow: { borderRadius: 14 },
  glow: {
    shadowColor: '#FFB300',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    height: 52,
    borderRadius: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 15,
    lineHeight: 20
  },
  icon: {
    marginLeft: 10
  },
})