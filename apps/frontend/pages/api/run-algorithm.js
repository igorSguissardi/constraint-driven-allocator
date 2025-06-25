// API route que atua como proxy para o endpoint do algoritmo
export default async function handler(req, res) {
  const { projectId, classifications } = req.query;
  
  // Log dos parâmetros recebidos
  console.log('API run-algorithm chamada com:', { projectId, classifications });
  
  // Verificação de parâmetros
  if (!projectId) {
    return res.status(400).json({ 
      error: 'Parâmetro obrigatório ausente',
      message: 'O parâmetro projectId é obrigatório' 
    });
  }
  
  const url = `http://localhost:5002/run-greedy-algorithm/${projectId}?classifications=${classifications || 1}`;
  console.log('Chamando API do algoritmo:', url);
  
  try {
    const apiResponse = await fetch(url, { method: 'GET' });
    
    if (!apiResponse.ok) {
      let errorMessage = `API returned status: ${apiResponse.status}`;
      
      try {
        // Tenta ler o corpo da resposta, se disponível
        const errorBody = await apiResponse.text();
        console.error('Resposta de erro da API:', errorBody);
        
        // Tenta converter para JSON se possível
        try {
          const errorJson = JSON.parse(errorBody);
          if (errorJson.message) {
            errorMessage = errorJson.message;
          } else if (errorJson.error) {
            errorMessage = errorJson.error;
          }
        } catch (jsonError) {
          // Se não for JSON, usa o texto como está
          if (errorBody && errorBody.length < 200) {
            errorMessage += ` - ${errorBody}`;
          }
        }
      } catch (bodyError) {
        console.error('Não foi possível ler o corpo da resposta de erro:', bodyError);
      }
      
      return res.status(apiResponse.status).json({
        error: 'Falha ao executar o algoritmo',
        message: errorMessage,
        status: apiResponse.status
      });
    }
    
    const data = await apiResponse.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Erro ao chamar o algoritmo:', error);
    return res.status(500).json({ 
      error: 'Falha ao executar o algoritmo',
      message: error.message,
      details: 'Ocorreu um erro ao tentar se comunicar com a API do algoritmo'
    });
  }
}
