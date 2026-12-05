import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { Colors } from '../../contants/Color'
import { dgl } from '../../utils/Responsive'
import AppText from '../../components/text/AppText'
import SafeArea from '../../components/safeArea/SafeArea'
import Round from '../../components/round/Round'
import { NotificationIcon } from '../../asset/svg/Svg'


const Home = () => {
  return (
    <SafeArea>
      <View style={styles.layout}>
        {/* header */}
        <View style={styles.header}>

          <View style={{ paddingTop: dgl * 0.01 }}>
            <AppText variant="subtitle" weight={400} color={Colors.lightBlue}>Good morning</AppText>
            <AppText variant="title" weight={600} style={{paddingTop: dgl * 0.004}}>Anil Raj</AppText>
          </View>

          <View style={{ paddingTop: dgl * 0.01 }}>
            <Round >
              <NotificationIcon />
              <View style={styles.barge} />
            </Round>
          </View>

        </View>
      </View>
      <View style={styles.bottomLayout}>

      </View>
    </SafeArea>
  )
}

export default Home

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    paddingHorizontal: dgl * 0.013,
    paddingTop: dgl * 0.01
  },
  bottomLayout: {
    flex: 1,
    borderTopRightRadius: dgl * 0.030,
    borderTopLeftRadius: dgl * 0.030,
    backgroundColor: Colors.paleGray
  },
  header: {
    justifyContent: "space-between",
    flexDirection: "row"

  },
  barge: {
    width: dgl * 0.006,
    height: dgl * 0.006,
    backgroundColor: Colors.yellow,
    borderRadius: dgl * 0.05,
    position: "absolute",
    top: dgl * 0.006,
    left: dgl * 0.024
  }
})