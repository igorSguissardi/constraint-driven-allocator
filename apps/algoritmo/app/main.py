from flask import Flask, request, jsonify, g
import jwt as pyjwt
import os
from functools import wraps
from dotenv import load_dotenv
from .algorithm import run_algorithm

# Carregar variáveis de ambiente
load_dotenv()

app = Flask(__name__)

# Configuração JWT - deve ser consistente com o backend NestJS
JWT_SECRET = os.getenv('JWT_SECRET', 'SUA_CHAVE_SECRETA_AQUI')
JWT_ALGORITHM = 'HS256'

def extract_token_from_header():
    auth_header = request.headers.get('Authorization')
    if not auth_header:
        return None
    parts = auth_header.split(' ')
    if len(parts) != 2 or parts[0].lower() != 'bearer':
        return None
    return parts[1]

def validate_token(token):
    try:
        decoded = pyjwt.decode(
            token, 
            JWT_SECRET, 
            algorithms=[JWT_ALGORITHM],
            options={"verify_sub": False}
        )
        
        # Verifica se contém os campos obrigatórios (consistente com payload do backend)
        required_fields = ['sub', 'email', 'iat', 'exp']
        for field in required_fields:
            if field not in decoded:
                return False, f"Campo obrigatório '{field}' não encontrado no token"
        
        user_data = {
            'userId': decoded['sub'],
            'email': decoded['email'],
            'role': decoded.get('role', None)
        }
        
        return True, user_data
        
    except pyjwt.ExpiredSignatureError:
        return False, "Token expirado"
    except pyjwt.InvalidTokenError as e:
        return False, f"Token inválido: {str(e)}"
    except Exception as e:
        return False, f"Erro na validação do token: {str(e)}"

def jwt_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = extract_token_from_header()
        
        if not token:
            return jsonify({
                "error": "Token não fornecido",
                "message": "É necessário fornecer um token Bearer no header Authorization"
            }), 401
        
        is_valid, token_data = validate_token(token)
        
        if not is_valid:
            return jsonify({
                "error": "Token inválido", 
                "message": token_data
            }), 401
        
        g.user = token_data
        g.token = token
        
        return f(*args, **kwargs)
    
    return decorated_function

@app.route('/run-algorithm/<int:project_id>', methods=['GET'])
@jwt_required
def run_algorithm_endpoint(project_id):
    try:
        user = g.user
        
        result = run_algorithm(project_id, user, g.token)
        
        return jsonify({
            "success": True,
            "project_id": project_id,
            "user": user,
            "data": result,
            "message": "Algoritmo executado com sucesso"
        }), 200
        
    except ValueError as ve:
        return jsonify({
            "error": "Erro de validação",
            "message": str(ve)
        }), 400
        
    except ConnectionError as ce:
        return jsonify({
            "error": "Erro de conexão",
            "message": "Não foi possível conectar com a API externa"
        }), 503
        
    except Exception as e:
        return jsonify({
            "error": "Erro interno do servidor",
            "message": str(e)
        }), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "error": "Endpoint não encontrado",
        "message": "A rota solicitada não existe"
    }), 404

@app.errorhandler(405)
def method_not_allowed(error):
    return jsonify({
        "error": "Método não permitido",
        "message": "O método HTTP utilizado não é permitido para esta rota"
    }), 405

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5002, debug=True)