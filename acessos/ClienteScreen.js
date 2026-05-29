import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import styles from '../estilos'; 

const API_URL = 'http://127.0.0.1:5000';

export default function ClienteScreen() {
  const [cardapio, setCardapio] = useState([]);
  const [carregando, setCarregando] = useState(true);
  // Guarda as quantidades de cada item (Ex: { id_do_item: quantidade })
  const [quantidades, setQuantidades] = useState({}); 

  const carregarCardapio = async () => {
    try {
      const resposta = await fetch(`${API_URL}/cardapio`);
      const dados = await resposta.json();
      setCardapio(dados);
      
      // Inicializa as quantidades de todos os produtos como 1
      let qtdInicial = {};
      dados.forEach(item => { qtdInicial[item.id] = 1; });
      setQuantidades(qtdInicial);
    } catch (erro) {
      alert("Erro ao carregar o cardápio.");
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarCardapio();
  }, []);

  const alterarQuantidade = (id, operacao) => {
    setQuantidades(prev => {
      const qtdAtual = prev[id] || 1;
      let novaQtd = operacao === '+' ? qtdAtual + 1 : qtdAtual - 1;
      if (novaQtd < 1) novaQtd = 1; // Não deixa ser menor que 1
      return { ...prev, [id]: novaQtd };
    });
  };

  const enviarPedido = async (item) => {
    const qtd = quantidades[item.id] || 1;
    const valorTotal = item.preco * qtd;

    try {
      const resposta = await fetch(`${API_URL}/pedido/adicionar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          produto_id: item.id,
          nome_produto: item.nome,
          quantidade: qtd,
          valor_total: valorTotal
        })
      });

      if (resposta.status === 201) {
        alert(`🎉 Pedido feito com sucesso!\n${qtd}x ${item.nome}\nTotal: R$ ${valorTotal.toFixed(2)}`);
      } else {
        alert("Erro ao processar pedido.");
      }
    } catch (erro) {
      alert("Erro ao conectar com o servidor.");
    }
  };

  if (carregando) {
    return (
      <View style={styles.conteiner1}>
        <ActivityIndicator size="large" color="blue" />
        <Text style={styles.textozero}>Buscando produtos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.conteiner1}>
      <Text style={styles.text}>🍕 Nosso Cardápio</Text>
      
      <FlatList
        data={cardapio}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.textozero}>Nenhum produto disponível hoje.</Text>}
        renderItem={({ item }) => {
          const qtd = quantidades[item.id] || 1;
          return (
            <View style={styles.linhadacomida}>
              <Text style={styles.texto2}>{item.nome} — R$ {parseFloat(item.preco).toFixed(2)}</Text>
              
              {/* Controle de Quantidade */}
              <View style={styles.linhaQuantidade}>
                <Text style={{ fontSize: 16 }}>Quantidade:</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity style={styles.botaoMaisMenos} onPress={() => alterarQuantidade(item.id, '-')}>
                    <Text style={styles.textoMaisMenos}>-</Text>
                  </TouchableOpacity>
                  <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{qtd}</Text>
                  <TouchableOpacity style={styles.botaoMaisMenos} onPress={() => alterarQuantidade(item.id, '+')}>
                    <Text style={styles.textoMaisMenos}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Botão de Finalizar */}
              <TouchableOpacity style={styles.botaoPedido} onPress={() => enviarPedido(item)}>
                <Text style={styles.textoBotaoPedido}>Pedir e Pagar (R$ {(item.preco * qtd).toFixed(2)})</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}