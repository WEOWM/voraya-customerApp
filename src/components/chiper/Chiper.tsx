import { Pressable, StyleSheet, View } from 'react-native'
import React from 'react'
import AppText from '../text/AppText'
import { dgl } from '../../utils/Responsive'
import { Colors } from '../../contants/Color'
import { PinIcon, ChevronDownIcon } from '../../asset/svg/Svg'

interface ChiperProps {
    children?: React.ReactNode
    location?: string
    onPress?: () => void
    LocationIcon?: boolean
    DownIcon?: boolean
}

const Chiper = ({ children, location = 'Kochi, Kerala', onPress, LocationIcon, DownIcon }: ChiperProps) => {
    return (
        <Pressable style={styles.chip} onPress={onPress}>
            {
                LocationIcon ?
                    <PinIcon iconColor={Colors.yellow} /> : null
            }


            <View style={styles.content}>
                {children ?? (
                    <AppText font="InterMedium" style={styles.text} numberOfLines={1}>
                        {location}
                    </AppText>
                )}
            </View>


            {
                DownIcon ?
                    <View style={styles.arrow}>
                        <ChevronDownIcon iconColor={Colors.lightBlue} />
                    </View> : null
            }
        </Pressable>
    )
}

export default Chiper

const styles = StyleSheet.create({
    chip: {
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        height: dgl * 0.038,
        paddingLeft: dgl * 0.014,
        paddingRight: dgl * 0.005,
        borderRadius: dgl * 0.05,
        borderWidth: 1,
        borderColor: '#243A6B',
        backgroundColor: '#14295A',
    },
    content: {
        marginLeft: dgl * 0.008,
        marginRight: dgl * 0.012,
    },
    text: {
        fontSize: 14,
        lineHeight: 18,
    },
    arrow: {
        width: dgl * 0.028,
        height: dgl * 0.028,
        borderRadius: dgl * 0.014,
        alignItems: 'center',
        justifyContent: 'center',
    },
})