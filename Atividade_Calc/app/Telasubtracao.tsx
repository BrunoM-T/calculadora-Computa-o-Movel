import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export const SubtracaoScreen = () => {
    const [num1, setNum1] = useState<string>('');
    const [num2, setNum2] = useState<string>('');
    const [resultado, setResultado] = useState<number | null>(null);

    const calcularSubtracao = () => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if (!isNaN(n1) && !isNaN(n2)) {
            // Operador de subtração (-)
            setResultado(n1 - n2);
        } else {
            setResultado(null);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Operação de Subtração (-)</Text>

            <TextInput
                style={styles.input}
                placeholder="Minuendo (Primeiro número)"
                keyboardType="numeric"
                value={num1}
                onChangeText={setNum1}
            />

            <TextInput
                style={styles.input}
                placeholder="Subtraendo (Segundo número)"
                keyboardType="numeric"
                value={num2}
                onChangeText={setNum2}
            />

            <TouchableOpacity
                style={[styles.botao, { backgroundColor: '#e91e63' }]}
                onPress={calcularSubtracao}
            >
                <Text style={styles.textoBotao}>Calcular Diferença</Text>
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
    container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff5f8' },
    titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#880e4f' },
    input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#f8bbd0', borderRadius: 8, padding: 15, fontSize: 18, marginBottom: 15 },
    botao: { padding: 15, borderRadius: 8, alignItems: 'center' },
    textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    resultadoContainer: { marginTop: 30, padding: 20, backgroundColor: '#fce4ec', borderRadius: 8, borderWidth: 1, borderColor: '#f8bbd0' },
    textoResultado: { fontSize: 24, textAlign: 'center', color: '#c2185b', fontWeight: 'bold' },
});
