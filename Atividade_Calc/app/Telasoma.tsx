import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export const SomaScreen = () => {
    const [num1, setNum1] = useState<string>('');
    const [num2, setNum2] = useState<string>('');
    const [resultado, setResultado] = useState<number | null>(null);

    const calcularSoma = () => {
        // parseFloat converte a string para número decimal
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if (!isNaN(n1) && !isNaN(n2)) {
            setResultado(n1 + n2);
        } else {
            setResultado(null); // Limpa se os campos estiverem vazios ou inválidos
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Operação de Soma (+)</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite o primeiro número"
                keyboardType="numeric"
                value={num1}
                onChangeText={setNum1}
            />

            <TextInput
                style={styles.input}
                placeholder="Digite o segundo número"
                keyboardType="numeric"
                value={num2}
                onChangeText={setNum2}
            />

            <TouchableOpacity style={styles.botao} onPress={calcularSoma}>
                <Text style={styles.textoBotao}>Calcular Soma</Text>
            </TouchableOpacity>

            {resultado !== null && (
                <View style={styles.resultadoContainer}>
                    <Text style={styles.textoResultado}>Resultado: {resultado}</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        color: '#333',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        fontSize: 18,
        marginBottom: 15,
    },
    botao: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    textoBotao: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    resultadoContainer: {
        marginTop: 30,
        padding: 20,
        backgroundColor: '#e3f2fd',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#90caf9',
    },
    textoResultado: {
        fontSize: 24,
        textAlign: 'center',
        color: '#1565c0',
        fontWeight: 'bold',
    },
});
