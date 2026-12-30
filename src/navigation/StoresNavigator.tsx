import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Screens from '../screens';

type ParamList = {
  Stores: undefined;
  Store: { id: string };
};

const StoresStack = createNativeStackNavigator<ParamList>();

const StoresNavigator: React.FunctionComponent = (): React.ReactElement => {
  return (
    <StoresStack.Navigator>
      <StoresStack.Screen
        name="Stores"
        component={Screens.Stores}
      />
      <StoresStack.Screen
        name="Store"
        component={Screens.Store}
      />
    </StoresStack.Navigator>
  );
};

export default StoresNavigator;
