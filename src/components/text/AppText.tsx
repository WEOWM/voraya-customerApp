import { StyleSheet, Text, TextProps, TextStyle } from 'react-native'
import React from 'react'

type Variant = 'title' | 'subtitle' | 'body' | 'caption'

interface AppTextProps extends TextProps {
    variant?: Variant
    color?: string
    weight?: TextStyle['fontWeight']
    align?: TextStyle['textAlign']
}

const AppText = ({
    variant = 'body',
    color = '#FFFFFF',
    weight,
    align,
    style,
    children,
    ...rest
}: AppTextProps) => {
    return (
        <Text
            style={[
                styles[variant],
                { color },
                weight && { fontWeight: weight },
                align && { textAlign: align },
                style,
            ]}
            {...rest}
        >
            {children}
        </Text>
    )
}

export default AppText

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    body: {
        fontSize: 14,
        fontWeight: '400',
    },
    caption: {
        fontSize: 12,
        fontWeight: '400',
    },
})