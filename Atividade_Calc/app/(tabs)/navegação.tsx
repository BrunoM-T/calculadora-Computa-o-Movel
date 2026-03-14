

import 'react-native-gesture-handler'; import React from 'react'; import { NavigationContainer } from '@react-navigation/native'; import { createDrawerNavigator } from '@react-navigation/drawer';
// Importando com os novos nomesimport { TelaHome } from './screens/TelaHome';import { TelaSoma } from './screens/TelaSoma';import { TelaSubtracao } from './screens/TelaSubtracao';import { TelaMultiplicacao } from './screens/TelaMultiplicacao';import { TelaDivisao } from './screens/TelaDivisao';
// Tipagem atualizada para o TypeScriptexport type RootDrawerParamList = {
Telahome: undefined;
Telasoma: undefined;
Telasubtracao: undefined;
Telamultiplicacao: undefined;
Teladivisao: undefined;
};
const Drawer = createDrawerNavigator<RootDrawerParamList>();
export default function App() {
    return (
        <NavigationContainer>
            <Drawer.Navigator initialRouteName="Telahome">

                <Drawer.Screen
                    name="Telahome"
                    component={Telahome}
                    options={{ title: 'Início' }}
                />

                <Drawer.Screen
                    name="Telasoma"
                    component={Telasoma}
                    options={{ title: 'Somar (+)' }}
                />

                <Drawer.Screen
                    name="Telasubtracao"
                    component={Telasubtracao}
                    options={{ title: 'Subtrair (-)' }}
                />

                <Drawer.Screen
                    name="Telammultiplicacao"
                    component={Telamultiplicacao}
                    options={{ title: 'Multiplicar (×)' }}
                />

                <Drawer.Screen
                    name="Teladivisao"
                    component={Teladivisao}
                    options={{ title: 'Dividir (÷)' }}
                />

            </Drawer.Navigator>
        </NavigationContainer>
    );
}


