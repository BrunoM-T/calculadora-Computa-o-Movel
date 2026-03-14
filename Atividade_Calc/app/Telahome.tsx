import React, { useState } from "react";
import { Text, View, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { blue } from "react-native-reanimated/lib/typescript/Colors";
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { RootDrawerParamList } from '../types';


type HomeProps = { navigation: DrawerNavigationProp<RootDrawerParamList, 'Home'> };

// sempre criar uma função inicial com nome qualquer , Ex: export function nome(){}
//export function Index() {
export const HomeScreen = ({ navigation }: HomeProps) => (
    <View style={styles.container}>
        <Text style={styles.titulo}>Calculadora de Operações basicas</Text>
        <View style={styles.menu}>
            <Button title="Ir para Soma" onPress={() => navigation.navigate('Soma')} />
            <Button title="Ir para Subtração" onPress={() => navigation.navigate('Subtracao')} color="#e91e63" />
            <Button title="Ir para Multiplicação" onPress={() => navigation.navigate('Multiplicacao')} color="#ff9800" />
            <Button title="Ir para Divisão" onPress={() => navigation.navigate('Divisao')} color="#4caf50" />
        </View>
    </View>
);

// constante criada para estilizar elementos Stylesheet.create
// definindo estilos , os parametros como cores , alinhamentos ficam entre '' e final , em vez de html que se usa ;
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
    menu: { gap: 10, width: '80%' }
});

// criando constante com parametro variavel , logo em seguida para definir utilizamos o setVariavel camelcase = useState()
// voce pode passar um tipo ao usestate entre <> , ex: number , ou string e passar entre parenteses um valor inicial como 0
//const [variavel, setVariavel] = useState<number>(0)
//const [variavel2, setVariavel2] = useState<number>(0)

// para definir um valor depois de definir a constante , temos que chamar a variavel e entre parenteses definir o valor (10);
//setVariavel(10);
//setVariavel2(5);

// criando uma função soma com return variavel1 + variavel 2 , somando
// function soma() {
// return variavel + variavel2
//}

/*return (
    //dentro da tag Text style se exibe todo o tipo de texto , como a div do html//
    // TouchableOpacity serve como um button do html , que ao clicado cria um efeito visual//
    <TouchableOpacity>
        <Text style={styles.home}>
            Calculadora de Operações basicas
        </Text>
    </TouchableOpacity>
*/




// constante criada para estilizar elementos Stylesheet.create
// definindo estilos , os parametros como cores , alinhamentos ficam entre '' e final , em vez de html que se usa ;


