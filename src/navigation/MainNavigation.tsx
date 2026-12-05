import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { StyleSheet } from "react-native";


import { CalendarIcon, GridIcon, HomeIcon, MessageIcon, ProfileIcon } from "../asset/svg/Svg";
import Home from "../screen/home/Home";
import Splash from "../screen/splash/Splash";
import Profile from "../screen/profile/Profile";
import Booking from "../screen/booking/Booking";
import Chat from "../screen/chat/Chat";
import More from "../screen/more/More";
import { Colors } from "../contants/Color";
import { dgl, wp } from "../utils/Responsive";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Fonts } from "../asset/fonts";
import SignUp from "../screen/auth/SignUp";
import Login from "../screen/auth/Login";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator()
const Drawer = createDrawerNavigator()

const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ animation: 'none', gestureEnabled: true }}>
            <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}
const BookingStack = () => {
    return (
        <Stack.Navigator screenOptions={{ animation: 'none', gestureEnabled: true }}>
            <Stack.Screen name="Booking" component={Booking} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}
const ChatStack = () => {
    return (
        <Stack.Navigator screenOptions={{ animation: 'none', gestureEnabled: true }}>
            <Stack.Screen name="chat" component={Chat} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}
const MoreStack = () => {
    return (
        <Stack.Navigator screenOptions={{ animation: 'none', gestureEnabled: true }}>
            <Stack.Screen name="more" component={More} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}
const ProfileStack = () => {
    return (
        <Stack.Navigator screenOptions={{ animation: 'none', gestureEnabled: true }}>
            <Stack.Screen name="profile" component={Profile} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}


const TABS = [
    { name: "HomeTab", title: "Home", Icon: HomeIcon, size: 24, component: HomeStack },
    { name: "BookingTab", title: "Booking", Icon: CalendarIcon, size: 22, component: BookingStack },
    { name: "ChatTab", title: "Chat", Icon: MessageIcon, size: 22, component: ChatStack },
    { name: "MoreTab", title: "More", Icon: GridIcon, size: 22, component: MoreStack },
    { name: "ProfileTab", title: "Profile", Icon: ProfileIcon, size: 22, component: ProfileStack },
];

const MainTabs = () => {
    const BAR_WIDTH = wp * 0.97
    const insets = useSafeAreaInsets()

    return (
        <Tab.Navigator screenOptions={{
            headerShown: false, animation: 'none',
            tabBarActiveTintColor: Colors.yellow,
            tabBarInactiveTintColor: Colors.lightBlue,
            tabBarStyle: [
                styles.tabBar,
                {
                    bottom: insets.bottom + 16,
                    left: 0,
                    right: 0,
                    marginHorizontal: (wp - BAR_WIDTH) / 2,
                },
            ],
            tabBarItemStyle: styles.tabItem,
            tabBarLabelStyle: styles.tabLabel,
            tabBarHideOnKeyboard: true,
        }}>
            {
                TABS.map(({ name, title, Icon, size, component }) => (
                    <Tab.Screen
                        key={name}
                        name={name}
                        component={component}
                        options={{
                            title,
                            tabBarIcon: ({ color }) => <Icon iconColor={color} width={size} height={size} />,
                        }}
                    />
                ))
            }

        </Tab.Navigator>
    );
};

export default function MainNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: "none", gestureEnabled: true }}>
            <Stack.Screen name="splash" component={Splash} options={{ headerShown: false }} />
            <Stack.Screen name="signup" component={SignUp} />
            <Stack.Screen name="login" component={Login} />
            <Stack.Screen name="Home" component={MainTabs} />
        </Stack.Navigator>
    )
}

const styles = StyleSheet.create({
    tabBar: {
        position: "absolute",
        height: 64,
        borderRadius: 32,
        backgroundColor: "#1C1C1E",
        borderTopWidth: 0,
        paddingBottom: 0,
        // // iOS shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        // // Android shadow
        elevation: 8,
    },
    tabItem: {
        paddingVertical: 3,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: "600",
        fontFamily: Fonts.InterSemiBold
    },
});