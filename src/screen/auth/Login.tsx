import React, { useState } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import AppText from '../../components/text/AppText'
import SafeArea from '../../components/safeArea/SafeArea'
import Button from '../../components/button/Button'
import { HomeIcon } from '../../asset/svg/Svg'
import TextInputBox from '../../components/textinput/TextInputBox'
import { dgl } from '../../utils/Responsive'
import validatePhone from '../helpers/validation/validatePhone'

const LABEL = '#4A5578'
const TEXT = '#14213D'

const Login = ({ navigation }: any) => {
    const insets = useSafeAreaInsets()
    const [phone, setPhone] = useState('')
    const [isPhoneValid, setIsPhoneValid] = useState<boolean>(false);

    const onPhoneChange = (text: string) => {
        const number = text.replace(/\D/g, '').slice(0, 10);

        setPhone(number);

        if (number.length === 10) {
            setIsPhoneValid(validatePhone(number));
        } else {
            setIsPhoneValid(false);
        }
    };

    const canContinue = isPhoneValid;

    const onSendOtp = () => {
        // TODO: call your send OTP API, then navigate to the OTP screen
        navigation?.navigate('Home')
    }

    return (
        <SafeArea backgroundColor="#FFFFFF" edges={[]}>
            <StatusBar barStyle="light-content" />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View>
                        {/* header */}
                        <LinearGradient
                            colors={['#0B1F4B', '#13306F']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0, y: 1 }}
                            style={[styles.header, { paddingTop: insets.top + 24 }]}
                        >
                            <View style={styles.logo}>
                                <HomeIcon width={30} height={30} />
                            </View>
                            <AppText font="InterSemiBold" style={styles.title}>
                                Welcome back
                            </AppText>
                            <AppText font="InterRegular" color="#B9C4DD" style={styles.subtitle}>
                                Sign in with your mobile number to book trusted workers.
                            </AppText>
                        </LinearGradient>

                        {/* form */}
                        <View style={styles.form}>
                            <AppText font="InterMedium" color={LABEL} style={styles.label}>
                                Mobile number
                            </AppText>
                            <View style={styles.phoneRow}>
                                <View style={styles.code}>
                                    <AppText font="InterMedium" color={TEXT} style={{ fontSize: 14 }}>
                                        +91
                                    </AppText>
                                </View>
                                <TextInputBox
                                    placeholder="98765 43210"
                                    keyboardType="phone-pad"
                                    value={phone}
                                    onChangeText={onPhoneChange}
                                    style={styles.phoneInput}
                                />
                            </View>

                            <Button title="Send OTP" onPress={onSendOtp} disabled={!canContinue} />

                            <AppText color={LABEL} style={styles.note}>
                                We'll text you a 6-digit code.
                            </AppText>
                        </View>
                    </View>

                    {/* footer */}
                    <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
                        <AppText color={LABEL} style={styles.footerText}>
                            New to HomeHero?{' '}
                        </AppText>
                        <Pressable onPress={() => navigation?.navigate('signup')}>
                            <AppText font="InterSemiBold" color={TEXT} style={styles.footerText}>
                                Create account
                            </AppText>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeArea>
    )
}

export default Login

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        justifyContent: 'space-between',
    },
    header: {
        paddingHorizontal: dgl * 0.024,
        paddingBottom: 32,
        minHeight: 260,
        justifyContent: 'flex-end',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    logo: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#1B3470',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 'auto',
    },
    title: {
        fontSize: 22,
        lineHeight: 28
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        marginTop: 6,
        maxWidth: 260
    },
    form: {
        paddingHorizontal: 24,
        paddingTop: 28,
    },
    label: {
        fontSize: 11,
        lineHeight: 14,
        marginBottom: 6
    },
    phoneRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    code: {
        width: 56,
        height: 50,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#DDE3EF',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    phoneInput: {
        flex: 1
    },
    note: {
        fontSize: 11,
        lineHeight: 14,
        textAlign: 'center',
        marginTop: 14,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingTop: 24,
    },
    footerText: {
        fontSize: 12,
        lineHeight: 16
    },
})