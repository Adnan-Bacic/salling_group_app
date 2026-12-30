import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Screens from '../screens';

type ParamList = {
  AntiFoodWasteZip: undefined;
  AntiFoodWasteStore: { id: string };
};

const FoodWasteStack = createNativeStackNavigator<ParamList>();

const AntiFoodWasteNavigator: React.FunctionComponent = (): React.ReactElement => {
  return (
    <FoodWasteStack.Navigator>
      <FoodWasteStack.Screen
        name="AntiFoodWasteZip"
        component={Screens.AntiFoodWasteZip}
      />
      <FoodWasteStack.Screen
        name="AntiFoodWasteStore"
        component={Screens.AntiFoodWasteStore}
      />
    </FoodWasteStack.Navigator>
  );
};

export default AntiFoodWasteNavigator;
