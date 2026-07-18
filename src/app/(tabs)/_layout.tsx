import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeTabs } from 'expo-router/unstable-native-tabs';


export default function TabLayout() {
    const insets = useSafeAreaInsets();
    // const [isTabBarHidden, setIsTabBarHidden] = useState(false);
    return (
        <NativeTabs>
          <NativeTabs.Trigger name='index'>
            <NativeTabs.Trigger.Label>Test</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon 
            sf={{default:"house",selected: "house.fill"}}
             md={{default:"home", selected: "home_filled"}}
             ></NativeTabs.Trigger.Icon>
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name='choosePhoto'>
            <NativeTabs.Trigger.Label>Listen&Choose</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon 
            sf={{default:"house",selected: "house.fill"}}
             md={{default:"home", selected: "home_filled"}}
             ></NativeTabs.Trigger.Icon>
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name='completeSentence'>
            <NativeTabs.Trigger.Label>Complete</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon 
            sf={{default:"house",selected: "house.fill"}}
             md={{default:"home", selected: "home_filled"}}
             ></NativeTabs.Trigger.Icon>
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name='matching'>
            <NativeTabs.Trigger.Label>Matching</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon 
            sf={{default:"house",selected: "house.fill"}}
             md={{default:"home", selected: "home_filled"}}
             ></NativeTabs.Trigger.Icon>
          </NativeTabs.Trigger>
         
             <NativeTabs.Trigger name='quiz'>
            <NativeTabs.Trigger.Label>Quiz</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon 
            src={require('../../../assets/images/tabIcons/explore.png')}
            ></NativeTabs.Trigger.Icon>
          </NativeTabs.Trigger>
        </NativeTabs>
// </TabBarContext>
        // Java tab
        // <Tabs screenOptions={{
        //     tabBarActiveTintColor: 'blue',
        //     headerShown: false,
        //     tabBarLabelPosition: 'below-icon',
        // }}>
        
        // <Tabs.Screen name = "index"
        //     options={{
        //     title : 'Home', 
        //     tabBarIcon: ({color}) => <FontAwesome size={28} name="home" color={color} />,
        // }}
        // />
        // <Tabs.Screen name= "quiz"
        //     options={{
        //         title: 'Quiz',
        //         tabBarIcon: ({color}) => <FontAwesome size = {28} name="cog" color={color}/> 
        //     }}
        //     />
        // </Tabs>
    );
}
