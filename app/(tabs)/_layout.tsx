import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

function Tabloyout(){
    return (
    <Tabs   screenOptions={{
        headerShown: false,
        tabBarShowLabel: false 
      }}>
        <Tabs.Screen name="gmail" options={{title:"Gmail" , tabBarIcon:({color}) => <MaterialIcons name="email" size={30} color={color}/> }}/>
        <Tabs.Screen name="meet" options={{title:"Meet" ,  tabBarIcon:({color}) => <MaterialIcons name="video-call" size={30} color={color}/>}}/>
        <Tabs.Screen name="index"options={{ href: null, }}/>
 </Tabs>
    )
};
export default Tabloyout;   