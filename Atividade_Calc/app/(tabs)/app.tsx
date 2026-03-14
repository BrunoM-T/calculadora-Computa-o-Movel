import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Importando com os novos nomes
import { TelaHome } from './screens/Telahome';
import { TelaSoma } from './screens/Telasoma';
import { TelaSubtracao } from './screens/Telasubtracao';
import { TelaMultiplicacao } from './screens/Telamultiplicacao';
import { TelaDivisao } from './screens/Teladivisao';

// Tipagem atualizada para o TypeScript
export type RootDrawerParamList = {
    TelaHome: undefined;
    TelaSoma: undefined;
    TelaSubtracao: undefined;
    TelaMultiplicacao: undefined;
    TelaDivisao: undefined;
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
                    component={Telsoma}
                    options={{ title: 'Somar (+)' }}
                />

                <Drawer.Screen
                    name="Telasubtracao"
                    component={Telasubtracao}
                    options={{ title: 'Subtrair (-)' }}
                />

                <Drawer.Screen
                    name="Telamultiplicacao"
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
