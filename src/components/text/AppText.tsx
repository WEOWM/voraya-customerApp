import { StyleSheet, Text, TextProps, TextStyle } from 'react-native'
import React from 'react'
import { Fonts, FontName } from '../../asset/fonts'

type Variant = 'title' | 'subtitle' | 'body' | 'caption'

interface AppTextProps extends TextProps {
    variant?: Variant
    color?: string
    font?: FontName
    align?: TextStyle['textAlign']
}

const AppText = ({
    variant = 'body',
    color = '#FFFFFF',
    font,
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
                font && { fontFamily: Fonts[font] },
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
    title: { fontSize: 22, lineHeight: 34, fontFamily: Fonts.InterSemiBold, includeFontPadding: false },
    subtitle: { fontSize: 13, lineHeight: 16, fontFamily: Fonts.InterRegular, includeFontPadding: false },
    body: { fontSize: 13, lineHeight: 16, fontFamily: Fonts.InterRegular, includeFontPadding: false },
    caption: { fontSize: 12, lineHeight: 15, fontFamily: Fonts.InterRegular, includeFontPadding: false },
})