import { StyleSheet, StyleProp, ViewStyle } from 'react-native'
import React from 'react'
import { SafeAreaView, Edge } from 'react-native-safe-area-context'
import { Colors } from '../../contants/Color'

interface SafeAreaProps {
    children?: React.ReactNode
    style?: StyleProp<ViewStyle>
    backgroundColor?: string
    edges?: Edge[]
}

const SafeArea = ({
    children,
    style,
    backgroundColor = Colors.primary,
    edges = ['top'],
}: SafeAreaProps) => {
    return (
        <SafeAreaView
            edges={edges}
            style={[styles.container, { backgroundColor }, style]}
        >
            {children}
        </SafeAreaView>
    )
}

export default SafeArea

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})