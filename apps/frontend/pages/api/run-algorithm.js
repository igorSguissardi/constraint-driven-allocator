// API route que atua como proxy para o endpoint do algoritmo
export default async function handler(req, res) {
  const { projectId, classifications } = req.query;
  
  try {
    const apiResponse = await fetch(
      `http://localhost:5002/run-greedy-algorithm/${projectId}?classifications=${classifications}`,
      { method: 'GET' }
    );
    
    if (!apiResponse.ok) {
      throw new Error(`API returned status: ${apiResponse.status}`);
    }
    
    const data = await apiResponse.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Erro ao chamar o algoritmo:', error);
    return res.status(500).json({ 
      error: 'Falha ao executar o algoritmo',
      message: error.message 
    });
  }
}
