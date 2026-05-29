import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import ClienteScreen from './acessos/ClienteScreen';
import GerenteScreen from './acessos/GerenteScreen';
import styles from './estilos'; // Puxando o seu arquivo de estilos

const API_URL = 'http://127.0.0.1:5000';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('login'); 
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const fazerLogin = async () => {
    if (!senha) return alert('Digite a senha!');
    try {
      const respuesta = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, senha: senha })
      });
      const dados = await respuesta.json();

      if (respuesta.status === 200) {
        if (dados.perfil === 'gerente') {
          setTelaAtual('gerente');
        } else {
          setTelaAtual('cliente');
        }
      } else {
        alert(dados.erro);
      }
    } catch (erro) {
      alert('Erro ao conectar no servidor.');
    }
  };

  const fazerCadastro = async () => {
    if (!email || !senha) return alert('Preencha e-mail e senha!');
    try {
      const resposta = await fetch(`${API_URL}/cadastro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, senha: senha })
      });
      const dados = await resposta.json();

      if (resposta.status === 201) {
        alert(dados.mensagem);
      } else {
        alert(dados.erro);
      }
    } catch (erro) {
      alert('Erro ao conectar no servidor.');
    }
  };

  if (telaAtual === 'cliente') return <ClienteScreen />;
  if (telaAtual === 'gerente') return <GerenteScreen />;

  return (
    <View style={styles.conteiner}>
      <Text style={styles.texto1}>🍕 Bem-vindo à Pizzaria!</Text>

      <TextInput 
        style={[styles.inputFormulario, { width: '80%' }]} 
        placeholder="E-mail (em branco para Gerente)" 
        value={email} 
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput 
        style={[styles.inputFormulario, { width: '80%' }]} 
        placeholder="Senha" 
        value={senha} 
        onChangeText={setSenha} 
        secureTextEntry={true} 
      />
      
      {/* Seus botões organizados lado a lado pelo seu estilo */}
      <View style={styles.blocobuntoes}>
        <Button title="Entrar" onPress={fazerLogin} />
        <Button title="Cadastrar" color="orange" onPress={fazerCadastro} />
      </View>
    </View>
  );
}