export const Fonts = {
    InterRegular: 'Inter_18pt-Regular',
    InterMedium: 'Inter_18pt-Medium',
    InterSemiBold: 'Inter_18pt-SemiBold',
    InterBold: 'Inter_18pt-Bold',
} as const

export type FontName = keyof typeof Fonts

export const FontWeights = {
    400: Fonts.InterRegular,
    500: Fonts.InterMedium,
    600: Fonts.InterSemiBold,
    700: Fonts.InterBold,
} as const

export type FontWeight = keyof typeof FontWeights