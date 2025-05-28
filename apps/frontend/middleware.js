import { NextResponse } from 'next/server';

// Rotas que não precisam de autenticação
const publicRoutes = ['/login', '/criar_conta'];

// Função para decodificar um token JWT
function decodeJwt(token) {
  try {
    if (!token) return null;
    
    // Divide o token em suas 3 partes
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    // Decodifica o payload (segunda parte)
    const base64Payload = parts[1];
    
    // Adiciona padding se necessário
    const base64 = base64Payload.replace(/-/g, '+').replace(/_/g, '/');
    const paddedBase64 = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=');
    
    // Converte o base64 para string
    const jsonPayload = Buffer.from(paddedBase64, 'base64').toString();
    
    // Converte a string para objeto
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Erro ao decodificar token:', error);
    return null;
  }
}

// Função para obter a página inicial com base na role
function getHomePageByRole(role) {
  // Role 1 ou 2 (admin/consolidador) -> inicialConsolidador
  if (role === 1 || role === 2) {
    return '/inicialConsolidador';
  }
  
  // Role 3 (requisitante) -> homeRequisitante
  if (role === 3) {
    return '/homeRequisitante';
  }
  
  // Se não tiver role definida, vai para login
  return '/login';
}

// Middleware de autenticação
export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Se a página for a raiz (/), redirecionamos com base no estado de autenticação
  if (pathname === '/') {
    // Verificar token
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
      // Se não tiver token, redireciona para login
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    try {
      // Decodificar o token para obter a role
      const decoded = decodeJwt(token);
      if (!decoded) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
      
      const role = decoded.role;
      
      // Obter a página inicial com base na role
      const homePage = getHomePageByRole(role);
      
      // Redirecionar para a página inicial correspondente
      return NextResponse.redirect(new URL(homePage, request.url));
    } catch (error) {
      // Se houver erro ao decodificar o token, redirecionamos para login
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  // Verificar se a rota é pública (exceto /)
  if (publicRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.next();
  }
  
  // Para rotas protegidas, verificar se existe token
  const token = request.cookies.get('token')?.value;
  
  if (!token) {
    // Se não tiver token, redireciona para login com o caminho atual para redirecionamento posterior
    const from = encodeURIComponent(pathname);
    return NextResponse.redirect(new URL(`/login`, request.url));
  }
  
  try {
    // Verificar se o token é válido
    const decoded = decodeJwt(token);
    if (!decoded) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    // Verificar se o token está expirado
    if (decoded.exp) {
      const expirationDate = new Date(decoded.exp * 1000);
      const currentDate = new Date();
      
      if (expirationDate < currentDate) {
        // Se o token estiver expirado, redireciona para login
        return NextResponse.redirect(new URL('/login', request.url));
      }
    }
    
    // Verificar se o usuário tem permissão para acessar a rota
    const role = decoded.role;
    
    // Rotas exclusivas para consolidadores (roles 1 e 2)
    if (pathname.startsWith('/inicialConsolidador') && role !== 1 && role !== 2) {
      // Redirecionar para a página correta com base na role
      return NextResponse.redirect(new URL(getHomePageByRole(role), request.url));
    }
    
    // Rotas exclusivas para requisitantes (role 3)
    if (pathname.startsWith('/homeRequisitante') && role !== 3) {
      // Redirecionar para a página correta com base na role
      return NextResponse.redirect(new URL(getHomePageByRole(role), request.url));
    }
    
    // Se chegou até aqui, o usuário está autenticado e tem permissão para acessar a rota
    return NextResponse.next();
  } catch (error) {
    // Se houver erro ao decodificar o token, redirecionamos para login
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

// Configuração para indicar em quais caminhos o middleware deve ser executado
export const config = {
  matcher: [
    /*
     * Exclui:
     * - Todas as requisições para arquivos estáticos (incluindo imagens, fontes, scripts, etc)
     * - Requisições para a API
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
