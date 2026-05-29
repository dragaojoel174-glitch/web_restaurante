import sqlite3

# Função auxiliar para conectar
def get_db():
    conn = sqlite3.connect('CARDAPIO.db')
    conn.row_factory = sqlite3.Row  # Isso facilita converter em dicionário
    return conn

def criar_tabelas():
    with get_db() as conn:
        cursor = conn.cursor()
        # Tabela de Usuários
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS usuarios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE,
                senha TEXT,
                perfil TEXT DEFAULT 'cliente'
            )
        ''')
        # Tabela de Produtos
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS produtos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT,
                preco REAL
            )
        ''')
        # Tabela de Pedidos
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS pedidos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                produto_id INTEGER,
                nome_produto TEXT,
                quantidade INTEGER,
                valor_total REAL
            )
        ''')
        conn.commit()

def buscar_usuario(email):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM usuarios WHERE email = ?", (email,))
        row = cursor.fetchone()
        return dict(row) if row else None

def cadastrar_usuario(email, senha):
    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute("INSERT INTO usuarios (email, senha, perfil) VALUES (?, ?, 'cliente')", (email, senha))
            conn.commit()
            return True
    except sqlite3.IntegrityError:
        return False

def buscar_produto():
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM produtos")
        return [dict(row) for row in cursor.fetchall()]

def inserir_produto(nome, preco):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("INSERT INTO produtos (nome, preco) VALUES (?, ?)", (nome, preco))
        conn.commit()

def deletar_produto(id_produto):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM produtos WHERE id = ?", (id_produto,))
        conn.commit()

def salvar_pedido(produto_id, nome, qtd, total):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("INSERT INTO pedidos (produto_id, nome_produto, quantidade, valor_total) VALUES (?, ?, ?, ?)", 
                       (produto_id, nome, qtd, total))
        conn.commit()