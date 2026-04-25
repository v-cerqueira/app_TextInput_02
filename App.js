import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

function CxTx({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
  maxLength,
  multiline = false,
  editable = true,
  secureTextEntry = false,
  autoCapitalize = 'sentences',
  autoCorrect = true,
}) {
  return (
    <View style={[styles.inputWrapper, multiline && styles.inputWrapperLarge]}>
      <TextInput
        style={[styles.input, multiline && styles.inputMultiline]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        maxLength={maxLength}
        multiline={multiline}
        editable={editable}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        textAlignVertical={multiline ? 'top' : 'center'}
        placeholder={editable ? label : undefined}
        placeholderTextColor="#7a7a7a"
      />
    </View>
  );
}

export default function App() {
  const [formData, setFormData] = useState({
    nome: '',
    idade: '',
    cpf: '',
    email: '',
    celular: '',
    observacao: '',
    senha: '',
  });

  const formatCpf = (text) => {
    const digits = text.replace(/\D/g, '').slice(0, 11);
    let formatted = '';

    for (let index = 0; index < digits.length; index += 1) {
      if (index === 3 || index === 6) {
        formatted += '.';
      }

      if (index === 9) {
        formatted += '-';
      }

      formatted += digits[index];
    }

    return formatted;
  };

  const formatPhone = (text) => {
    const digits = text.replace(/\D/g, '').slice(0, 11);

    if (!digits.length) {
      return '';
    }

    if (digits.length <= 2) {
      return `(${digits}`;
    }

    if (digits.length <= 7) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const handleChange = (field, text) => {
    let formattedText = text;

    if (field === 'nome') {
      formattedText = text.toUpperCase();
    }

    if (field === 'idade') {
      formattedText = text.replace(/\D/g, '');
    }

    if (field === 'celular') {
      formattedText = formatPhone(text);
    }

    if (field === 'cpf') {
      formattedText = formatCpf(text);
    }

    setFormData((prevState) => ({
      ...prevState,
      [field]: formattedText,
    }));
  };

  const campos = [
    {
      key: 'nome',
      label: 'Digite seu nome',
      maxLength: 30,
      autoCapitalize: 'characters',
      autoCorrect: false,
    },
    {
      key: 'idade',
      label: 'qual a sua idade?',
      keyboardType: 'numeric',
      maxLength: 2,
      autoCapitalize: 'none',
      autoCorrect: false,
    },
    {
      key: 'cpf',
      label: 'CPF:999.999.999-00',
      keyboardType: 'numeric',
      maxLength: 14,
      autoCapitalize: 'none',
      autoCorrect: false,
    },
    {
      key: 'email',
      label: 'Digite seu e-mail',
      keyboardType: 'email-address',
      autoCapitalize: 'none',
      autoCorrect: false,
    },
    {
      key: 'celular',
      label: '(xx) xxxxx-xxxx',
      keyboardType: 'numeric',
      maxLength: 15,
      autoCapitalize: 'none',
      autoCorrect: false,
    },
    {
      key: 'observacao',
      label: 'Observações:',
      multiline: true,
      maxLength: 200,
    },
    {
      key: 'senha',
      label: 'Digite sua senha',
      secureTextEntry: true,
      maxLength: 5,
      autoCapitalize: 'none',
      autoCorrect: false,
    },
  ];

  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerBox}>
          <Text style={styles.headerTitle}>Aula 06 - Desafio 02</Text>
          <Text style={styles.headerSubtitle}>Componente InputText</Text>
        </View>

        <Text style={styles.formTitle}>Verifique o Formulário abaixo:</Text>

        {campos.map((campo) => (
          <CxTx
            key={campo.key}
            label={campo.label}
            value={formData[campo.key]}
            onChangeText={(text) => handleChange(campo.key, text)}
            keyboardType={campo.keyboardType}
            maxLength={campo.maxLength}
            multiline={campo.multiline}
            editable={campo.editable}
            secureTextEntry={campo.secureTextEntry}
            autoCapitalize={campo.autoCapitalize}
            autoCorrect={campo.autoCorrect}
          />
        ))}
      </ScrollView>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 28,
    paddingTop: 18,
    paddingBottom: 40,
  },
  headerBox: {
    backgroundColor: '#d9d9d9',
    borderRadius: 32,
    paddingVertical: 28,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginBottom: 54,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#000000',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 28,
    color: '#000000',
    marginTop: 22,
    textAlign: 'center',
  },
  formTitle: {
    fontSize: 24,
    color: '#111111',
    marginBottom: 30,
  },
  inputWrapper: {
    borderWidth: 1.5,
    borderColor: '#3b3b3b',
    minHeight: 82,
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginBottom: 20,
    position: 'relative',
  },
  inputWrapperLarge: {
    minHeight: 180,
    paddingTop: 18,
  },
  input: {
    fontSize: 28,
    color: '#444444',
    paddingVertical: 0,
    width: '100%',
  },
  inputMultiline: {
    flex: 1,
    paddingTop: 0,
  },
});
