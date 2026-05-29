import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';
import styles from '../estilos'; 

const API_URL = 'http://127.0.0.1:5000';

const SENHA_GERENTE = 'admin123'; 

export default function GerenteScreen() {
  const [cardapio, setCardapio] = useState([]);
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');

  const carregarCardapio = async () => {
    try {
      const resposta = await fetch(`${API_URL}/cardapio`);
      const dados = await resposta.json();
      setCardapio(dados);
    } catch (erro) {
      console.log("Erro ao buscar cardápio");
    }
  };

  useEffect(() => {
    carregarCardapio();
  }, []);

  const adicionarProduto = async () => {
    if (!nome || !preco) return alert("Preencha todos os campos!");

    try {
      const resposta = await fetch(`${API_URL}/cardapio/adicionar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: nome, preco: preco, senha: SENHA_GERENTE })
      });

      if (resposta.status === 201) {
        alert("Adicionado com sucesso!");
        setNome(''); setPreco('');
        carregarCardapio(); 
      } else {
        const dados = await resposta.json();
        alert(dados.erro);
      }
    } catch (erro) {
      alert("Erro ao conectar com a API.");
    }
  };

  const removerProduto = async (idDoProduto) => {
    try {
      const resposta = await fetch(`${API_URL}/remover/cardapio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: idDoProduto, senha: SENHA_GERENTE })
      });

      if (resposta.status === 200) {
        alert("Removido!");
        carregarCardapio(); 
      } else {
        const dados = await resposta.json();
        alert(dados.erro);
      }
    } catch (erro) {
      alert("Erro ao conectar com a API.");
    }
  };

  return (
    <View style={styles.conteiner3}>
      <Text style={styles.text6}>Painel do Gerente 🛠️</Text>

      <TextInput style={styles.inputFormulario} placeholder="Nome do Lanche" value={nome} onChangeText={setNome} />
      <TextInput style={styles.inputFormulario} placeholder="Preço (Ex: 22.90)" keyboardType="numeric" value={preco} onChangeText={setPreco} />
      <Button title="Salvar no Cardápio" color="red" onPress={adicionarProduto} />

      <Text style={styles.sublista}>Produtos Cadastrados:</Text>

      <FlatList
        data={cardapio}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.linhadopro}>
            <Text style={styles.textodolanche}>{item.nome} — R$ {parseFloat(item.preco).toFixed(2)}</Text>
            
            <TouchableOpacity onPress={() => removerProduto(item.id)}>
              <Text style={{ color: 'red', fontWeight: 'bold', fontSize: 18, paddingHorizontal: 10 }}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}