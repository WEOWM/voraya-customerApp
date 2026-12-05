export const Fonts = {
    InterRegular: 'Inter_18pt-Regular',
    InterMedium: 'Inter_18pt-Medium',
    InterSemiBold: 'Inter_18pt-SemiBold',
    InterBold: 'Inter_18pt-Bold',
} as const

export type FontName = keyof typeof Fonts