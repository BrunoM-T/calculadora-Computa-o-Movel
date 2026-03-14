import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export const MultiplicacaoScreen = () => {
    const [num1, setNum1] = useState<string>('');
    const [num2, setNum2] = useState<string>('');
    const [resultado, setResultado] = useState<number | null>(null);

    const calcularMultiplicacao = () => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if (!isNaN(n1) && !isNaN(n2)) {
            // Operador de multiplicação (*)
            setResultado(n1 * n2);
        } else {
            setResultado(null);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Multiplicação (×)</Text>

            <TextInput
                style={styles.input}
                placeholder="Fator 1"
                keyboardType="numeric"
                value={num1}
                onChangeText={setNum1}
            />

            <TextInput
                style={styles.input}
                placeholder="Fator 2"
                keyboardType="numeric"
                value={num2}
                onChangeText={setNum2}
            />

            <TouchableOpacity
                style={[styles.botao, { backgroundColor: '#ff9800' }]}
                onPress={calcularMultiplicacao}
            >
                <Text style={styles.textoBotao}>Calcular Produto</Text>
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
    container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fffcf5' },
    titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#e65100' },
    input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ffe0b2', borderRadius: 8, padding: 15, fontSize: 18, marginBottom: 15 },
    botao: { padding: 15, borderRadius: 8, alignItems: 'center' },
    textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    resultadoContainer: { marginTop: 30, padding: 20, backgroundColor: '#fff3e0', borderRadius: 8, borderWidth: 1, borderColor: '#ffe0b2' },
    textoResultado: { fontSize: 24, textAlign: 'center', color: '#e65100', fontWeight: 'bold' },
});
