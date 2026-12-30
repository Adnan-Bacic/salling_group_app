import React from 'react';
import { BottomTabBarProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CommonActions, useTheme } from '@react-navigation/native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { BottomNavigation } from 'react-native-paper';
import StoresNavigator from './StoresNavigator';
import AntiFoodWasteNavigator from './AntiFoodWasteNavigator';
import SuggestionsNavigator from './SuggestionsNavigator';

const Tab = createBottomTabNavigator();

// https://callstack.github.io/react-native-paper/docs/components/BottomNavigation/BottomNavigationBar
const MaterialTabBar: React.FunctionComponent<BottomTabBarProps> = ({
  navigation, state, descriptors, insets,
}): React.ReactElement => {
  const { colors } = useTheme();

  return (
    <BottomNavigation.Bar
      // use the navigation colors instead of the paper ones
      theme={{ colors: { primary: colors.primary, surface: colors.card } }}
      // paper 5 doesnt fade the inactive labels itself
      inactiveColor="rgba(255, 255, 255, 0.5)"
      navigationState={state}
      safeAreaInsets={insets}
      onTabPress={({ route, preventDefault }) => {
        const event = navigation.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });

        if (event.defaultPrevented) {
          preventDefault();
        } else {
          navigation.dispatch({
            ...CommonActions.navigate(route.name, route.params),
            target: state.key,
          });
        }
      }}
      renderIcon={({ route, focused, color }) => {
        return descriptors[route.key].options.tabBarIcon?.({
          focused: focused,
          color: color,
          size: 24,
        }) ?? null;
      }}
      getLabelText={({ route }) => {
        const { tabBarLabel } = descriptors[route.key].options;

        return typeof tabBarLabel === 'string' ? tabBarLabel : route.name;
      }}
    />
  );
};

const renderTabBar = (props: BottomTabBarProps): React.ReactElement => {
  return (
    <MaterialTabBar
      {...props}
    />
  );
};

const BottomNavigator: React.FunctionComponent = (): React.ReactElement => {
  return (
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{
        // the nested stacks have their own headers
        headerShown: false,
        tabBarIcon: () => {
          const renderTabBarIcon = () => {
            // return <Text>123</Text>;
            const iconName = 'heart';
            return (
              <Ionicons
                name={iconName}
                size={20}
                color="red"
              />
            );
          };

          return renderTabBarIcon();
        },
      }}
    >
      <Tab.Screen
        name="StoresNavigator"
        component={StoresNavigator}
        options={{
          tabBarLabel: 'Stores',
        }}
      />
      <Tab.Screen
        name="AntiFoodWasteNavigator"
        component={AntiFoodWasteNavigator}
        options={{
          tabBarLabel: 'Anti Food Waste',
        }}
      />
      <Tab.Screen
        name="SuggestionsNavigator"
        component={SuggestionsNavigator}
        options={{
          tabBarLabel: 'Suggestions',
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomNavigator;
