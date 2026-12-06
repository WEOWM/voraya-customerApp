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
import Svg, { Path } from 'react-native-svg'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Colors } from '../../contants/Color'
import AppText from '../../components/text/AppText'
import SafeArea from '../../components/safeArea/SafeArea'

import Button from '../../components/button/Button'
import { HomeIcon } from '../../asset/svg/Svg'
import TextInputBox from '../../components/textinput/TextInputBox'

const LABEL = '#4A5578'
const TEXT = '#14213D'

const Checkbox = ({ checked, onPress }: { checked: boolean; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    hitSlop={8}
    style={[styles.checkbox, checked && styles.checkboxOn]}
  >
    {checked && (
      <Svg width={12} height={12} viewBox="0 0 14 14" fill="none">
        <Path
          d="M3 7.5L5.8 10L11 4"
          stroke="#14213D"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    )}
  </Pressable>
)

const SignUp = ({ navigation }: any) => {
  const insets = useSafeAreaInsets()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(true)

  // formats 9876543210 -> 98765 43210
  const onPhoneChange = (text: string) => {
    const d = text.replace(/\D/g, '').slice(0, 10)
    setPhone(d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d)
  }

  const canContinue =
    name.trim().length > 1 && phone.replace(/\s/g, '').length === 10 && agreed

  const onContinue = () => {
    // TODO: call your sign up / OTP API, then navigate
    navigation?.navigate('Home')
  }

  return (
    <SafeArea backgroundColor={Colors.white} edges={[]}>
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
                Create your account
              </AppText>
              <AppText font="InterRegular" color="#B9C4DD" style={styles.subtitle}>
                It takes less than a minute.
              </AppText>
            </LinearGradient>

            {/* form */}
            <View style={styles.form}>
              <AppText font="InterMedium" color={LABEL} style={styles.label}>Full name</AppText>
              <TextInputBox
                placeholder="Full name"
                value={name}
                onChangeText={setName}
                style={styles.field}
              />

              <AppText font="InterMedium" color={LABEL} style={styles.label}>Mobile number</AppText>
              <View style={styles.phoneRow}>
                <View style={styles.code}>
                  <AppText font="InterMedium" color={TEXT} style={{ fontSize: 14 }}>+91</AppText>
                </View>
                <TextInputBox
                  placeholder="98765 43210"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={onPhoneChange}
                  style={styles.phoneInput}
                />
              </View>

              <AppText font="InterMedium" color={LABEL} style={styles.label}>Email (optional)</AppText>
              <TextInputBox
                placeholder="name@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                style={styles.field}
              />

              <View style={styles.terms}>
                <Checkbox checked={agreed} onPress={() => setAgreed(v => !v)} />
                <AppText color={LABEL} style={styles.termsText}>
                  I agree to the Terms and Privacy Policy.
                </AppText>
              </View>

              <Button title="Continue" onPress={onContinue} disabled={!canContinue} />
            </View>
          </View>

          {/* footer sits at the bottom */}
          <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
            <AppText color={LABEL} style={styles.footerText}>Already have an account? </AppText>
            <Pressable onPress={() => navigation?.navigate('login')}>
              <AppText font="InterSemiBold" color={TEXT} style={styles.footerText}>Sign in</AppText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeArea>
  )
}

export default SignUp

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 28,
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
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },
  form: {
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    marginBottom: 6,
  },
  field: {
    marginBottom: 18,
  },
  phoneRow: {
    flexDirection: 'row',
    marginBottom: 18,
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
    flex: 1,
  },
  terms: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  termsText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 12,
    lineHeight: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#B9C4DD',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {
    backgroundColor: '#FFC107',
    borderColor: '#FFC107',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 24,
  },
  footerText: {
    fontSize: 12,
    lineHeight: 16,
  },
})