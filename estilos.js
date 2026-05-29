// estilos.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  // --- ESTILOS DA TELA DE LOGIN (App.js) ---
  conteiner: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  texto1: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  blocobuntoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 10,
  },

  // --- ESTILOS DA TELA DO CLIENTE (ClienteScreen.js) ---
  conteiner1: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    paddingTop: 50,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'blue',
    textAlign: 'center',
    marginBottom: 20,
  },
  textozero: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
    marginVertical: 20,
  },
  linhadacomida: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },
  texto2: {
    fontSize: 18,
    color: '#333',
  },

  // --- ESTILOS DA TELA DO GERENTE (GerenteScreen.js) ---
  conteiner3: {
    flex: 1,
    backgroundColor: '#fff6f6',
    padding: 20,
    paddingTop: 50,
  },
  text6: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputFormulario: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  sublista: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#444',
  },
  linhadopro: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ffcccc',
  },
  textodolanche: {
    fontSize: 18,
    color: '#333',
    fontWeight: '500',
  },
  // --- NOVOS ESTILOS PARA FAZER PEDIDO ---
  botaoPedido: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
  },
  textoBotaoPedido: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  linhaQuantidade: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'space-between'
  },
  botaoMaisMenos: {
    backgroundColor: '#ddd',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  textoMaisMenos: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});