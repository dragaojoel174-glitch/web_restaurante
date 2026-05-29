from flask import Flask, request, jsonify
from flask_cors import CORS
import database

app = Flask(__name__)
CORS(app)

CHAVE_SEGRETA = 'admin123'

# Garante que as tabelas existam ao iniciar
database.criar_tabelas()

@app.route('/login', methods=['POST'])
def verificar_login():
    dados = request.json or {}
    email = dados.get('email', '').strip()
    senha = dados.get('senha', '').strip()

    # Admin (Gerente)
    if email == "" and senha == CHAVE_SEGRETA:
        return jsonify({"perfil": "gerente", "mensagem": "Olá, Gerente!"}), 200
        
    # Cliente
    if email and senha:
        usuario = database.buscar_usuario(email)
        if usuario and usuario['senha'] == senha:
            return jsonify({"perfil": "cliente", "mensagem": f"Olá, {email}!"}), 200
        return jsonify({"erro": "E-mail ou senha incorretos!"}), 401
            
    return jsonify({"erro": "Preencha os dados!"}), 400
    
@app.route('/cadastro', methods=['POST'])
def cadastrar_cliente():
    dados = request.json or {}
    if database.cadastrar_usuario(dados.get('email'), dados.get('senha')):
        return jsonify({"mensagem": "Cadastrado!"}), 201
    return jsonify({"erro": "Erro ao cadastrar (e-mail já existe?)"}), 400
    
@app.route('/cardapio', methods=['GET'])
def listar_cardapio():
    return jsonify(database.buscar_produto())

@app.route('/cardapio/adicionar', methods=['POST'])
def adicinar_produtos():
    dados = request.json or {}
    if dados.get('senha') != CHAVE_SEGRETA:
        return jsonify({"erro": "Acesso negado!"}), 403
    database.inserir_produto(dados.get('nome'), dados.get('preco'))
    return jsonify({"mensagem": "Salvo!"}), 201

@app.route('/remover/cardapio', methods=['POST'])
def remover_produto():
    dados = request.json or {}
    if dados.get('senha') != CHAVE_SEGRETA:
        return jsonify({"erro": "Acesso negado!"}), 403
    database.deletar_produto(dados.get('id'))
    return jsonify({"mensagem": "Removido!"}), 200

@app.route('/pedido/adicionar', methods=['POST'])
def adicionar_pedido():
    dados = request.json or {}
    try:
        database.salvar_pedido(dados['produto_id'], dados['nome_produto'], dados['quantidade'], dados['valor_total'])
        return jsonify({'mensagem': 'Pedido registrado!'}), 201
    except Exception as e:
        return jsonify({'erro': str(e)}), 500

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)