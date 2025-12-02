import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Button, ScrollView } from 'react-native';

export default function TPCalculatrice() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [op, setOp] = useState('');
  const [result, setResult] = useState('');

  const selectOp = (symbol) => setOp(symbol);

  const handleCalculate = () => {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (isNaN(x) || isNaN(y) || !op) {
      setResult('Veuillez saisir deux nombres et choisir un opérateur.');
      return;
    }
    let r = 0;
    switch (op) {
      case '+':
        r = x + y;
        break;
      case '-':
        r = x - y;
        break;
      case '*':
        r = x * y;
        break;
      default:
        setResult('Opérateur inconnu');
        return;
    }
    setResult(String(r));
  };

  const handleClear = () => {
    setA('');
    setB('');
    setOp('');
    setResult('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>TP — Calculatrice</Text>

      <Text style={styles.label}>Valeur A</Text>
      <TextInput
        style={styles.input}
        keyboardType="decimal-pad"
        placeholder="Entrez un nombre"
        value={a}
        onChangeText={setA}
      />

      <Text style={styles.label}>Valeur B</Text>
      <TextInput
        style={styles.input}
        keyboardType="decimal-pad"
        placeholder="Entrez un nombre"
        value={b}
        onChangeText={setB}
      />

      <Text style={styles.label}>Opérateur</Text>
      <View style={styles.row}>
        {['+', '-', '*'].map((symbol) => (
          <Pressable
            key={symbol}
            onPress={() => selectOp(symbol)}
            style={[styles.opBtn, op === symbol && styles.opBtnActive]}
          >
            <Text style={[styles.opText, op === symbol && styles.opTextActive]}>{symbol}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.actions}>
        <Button title="Calculer" onPress={handleCalculate} />
        <View style={{ width: 12 }} />
        <Button title="Clear" color="#dc3545" onPress={handleClear} />
      </View>

      <Text style={styles.resultLabel}>Résultat :</Text>
      <Text style={styles.resultValue}>{result}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  opBtn: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  opBtnActive: {
    backgroundColor: '#007BFF',
    borderColor: '#007BFF',
  },
  opText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  opTextActive: {
    color: 'white',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 20,
  },
  resultLabel: {
    marginTop: 20,
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '600',
  },
  resultValue: {
    alignSelf: 'flex-start',
    fontSize: 20,
    marginTop: 6,
  },
});
