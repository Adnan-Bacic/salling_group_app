import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Screens from '../screens';

type ParamList = {
  RelevantProducts: undefined;
  SimilarProducts: { id: string };
  FrequentlyBoughtTogehter: { id: string };
};

const SuggestionsStack = createNativeStackNavigator<ParamList>();

const AntiFoodWasteNavigator: React.FunctionComponent = (): React.ReactElement => {
  return (
    <SuggestionsStack.Navigator>
      <SuggestionsStack.Screen
        name="RelevantProducts"
        component={Screens.RelevantProducts}
      />
      <SuggestionsStack.Screen
        name="SimilarProducts"
        component={Screens.SimilarProducts}
      />
      <SuggestionsStack.Screen
        name="FrequentlyBoughtTogehter"
        component={Screens.FrequentlyBoughtTogehter}
      />
    </SuggestionsStack.Navigator>
  );
};

export default AntiFoodWasteNavigator;
