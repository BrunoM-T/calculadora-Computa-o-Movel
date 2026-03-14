import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';

export const DivisaoScreen = () => {
    const [n1, setN1] = useState('');
    const [n2, setN2] = useState('');
    const [res, setRes] = useState<string | number>('');

    const calcular = () => {
        const val1 = parseFloat(n1);
        const val2 = parseFloat(n2);

        if (val2 === 0) {
            Alert.alert("Erro", "Não é possível dividir por zero!");
            setRes("Erro");
        } else {
            setRes(val1 / val2);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Divisão (÷)</Text>
            <TextInput style={styles.input} keyboardType="numeric" onChangeText={setN1} placeholder="Numerador" />
            <TextInput style={styles.input} keyboardType="numeric" onChangeText={setN2} placeholder="Denominador" />
            <Button title="Dividir" onPress={calcular} color="#4caf50" />
            <Text style={styles.res}>Resultado: {res}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center' },
    label: { fontSize: 20, marginBottom: 10, textAlign: 'center' },
    input: { borderBottomWidth: 1, marginBottom: 20, padding: 5, fontSize: 18 },
    res: { fontSize: 22, marginTop: 20, textAlign: 'center', fontWeight: 'bold' }
});
