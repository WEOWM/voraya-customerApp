import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";


import Home from "../screen/home/Home";
import Splash from "../screen/splash/Splash";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator()
const Drawer = createDrawerNavigator()

const HomeStack = () => {
    <Stack.Navigator screenOptions={{animation: 'none', gestureEnabled: true}}>
        <Stack.Screen name="Home" component={Home} options={{headerShown: false}}/>

    </Stack.Navigator>
}

export default function MainNavigator() {

    return (
        <Stack.Navigator screenOptions={{headerShown: false, animation: "none", gestureEnabled: true}}>
            <Stack.Screen name="splash" component={Splash} options={{headerShown: false}}/>
             <Stack.Screen name="Home" component={Home} />
        </Stack.Navigator>
    )
}
