import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import apiFetch from '../api/apiFetch';
import { COLORS } from '../styles/theme';

export default function RegisterScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [matricula, setMatricula] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const irALoginPor401 = useCallback(() => {
    if (navigation?.reset) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } else if (navigation?.replace) {
      navigation.replace('Login');
    }
  }, [navigation]);

  const handleRegister = async () => {
    if (loading) return;

    if (
      !nombre.trim() ||
      !matricula.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      return Alert.alert(
        'Campos incompletos',
        'Completa todos los campos para registrarte.'
      );
    }

    if (password !== confirmPassword) {
      return Alert.alert(
        'Contraseñas distintas',
        'La contraseña y su confirmación deben coincidir.'
      );
    }

    setLoading(true);
    try {
      await apiFetch.post(
        '/api/auth/register',
        {
          nombre: nombre.trim(),
          matricula: matricula.trim(),
          email: email.trim(),
          password,
          rol: 'USER',
        },
        irALoginPor401
      );

      Alert.alert(
        'Registro exitoso',
        'Tu cuenta de estudiante fue creada. Ya puedes iniciar sesión.',
        [
          {
            text: 'Ir a Login',
            onPress: () =>
              navigation?.reset
                ? navigation.reset({ index: 0, routes: [{ name: 'Login' }] })
                : navigation?.replace('Login'),
          },
        ]
      );
    } catch (error) {
      const msg = error?.message || 'No se pudo completar el registro.';
      if (!msg.includes('401')) {
        Alert.alert(
          msg.includes('403') ? 'Acceso restringido' : 'Error en registro',
          msg
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitle}>Registro de estudiante (USER)</Text>

          <Text style={styles.label}>Nombre completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Ana López"
            placeholderTextColor={COLORS.muted}
            value={nombre}
            onChangeText={setNombre}
          />

          <Text style={styles.label}>Matrícula</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. 22300123"
            placeholderTextColor={COLORS.muted}
            value={matricula}
            onChangeText={setMatricula}
          />

          <Text style={styles.label}>Correo</Text>
          <TextInput
            style={styles.input}
            placeholder="alumno@utr.edu.mx"
            placeholderTextColor={COLORS.muted}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="Mínimo 6 caracteres"
            placeholderTextColor={COLORS.muted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>Confirmar contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="Repite tu contraseña"
            placeholderTextColor={COLORS.muted}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity
            style={[styles.btnPrimary, loading && { backgroundColor: COLORS.muted }]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.btnText}>Registrarme</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.linkBtn}
            disabled={loading}
          >
            <Text style={styles.linkText}>Volver a Iniciar Sesión</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    paddingVertical: 32,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 22,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#D1D1D1',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  linkBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 13,
  },
});