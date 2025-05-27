import Head from 'next/head';
import { useState, useEffect } from 'react';
import { parseZonedDateTime } from "@internationalized/date";
import '../styles/criarProjeto.css';

export default function Home() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());

    if (typeof window !== 'undefined') {
      Promise.all([
        import('jquery'),
        import('select2/dist/css/select2.min.css'),
        import('select2/dist/js/select2.min.js')
      ]).then(([{ default: $ }]) => {
        window.$ = window.jQuery = $;

        const tryInitSelect2 = () => {
          if (typeof $('.js-example-basic-multiple').select2 === 'function') {
            $('.js-example-basic-multiple').select2({
              placeholder: 'Selecione uma opção',
              allowClear: true,
              width: 'resolve',
              minimumResultsForSearch: 0
            });
          } else {
            setTimeout(tryInitSelect2, 50);
          }
        };

        tryInitSelect2();
      });
    }
  }, []);

  return (
    <div className="container">
      <Head>
        <title className='titulo'>Criar Projeto</title>
      </Head>
      <div className="main-container">
        <h1 className="titulo">Criar Projeto</h1>
        <div className="form-container">
          <form className='formulario-criar-projeto'>
            <div className="form-fields">
              <div className='primeira-fileira'>
                <div>
                  <label htmlFor="nomeProjeto">Nome</label>
                  <input
                    id="nomeProjeto"
                    type="text"
                    placeholder="Ex: Projeto Teste1"
                    required
                  />
                </div>
                <div>
                  <label>Tempo das fases do projeto (em dias)</label>
                  <select
                    id="familias"
                    className="js-example-basic-multiple"
                    name="familias"
                    style={{ width: '100%' }}
                  >
                    <option value="familia_mock_1">Brasil</option>
                  </select>
                </div>
              </div>

              <div className='segunda-fileira'>
                <div>
                  <label htmlFor="dataHoraAgendamento">Data e Horário do Agendamento</label>
                  <input
                    id="dataHoraAgendamento"
                    type="datetime-local"
                    name="dataHoraAgendamento"
                    style={{ padding: '8px', borderRadius: '6px', border: '1px solid #bdbdbd' }}
                  />
                </div>

                <div>
                  <label htmlFor="dataHoraEncerramento">Data e Horário de encerramento</label>
                  <input
                    id="dataHoraEncerramento"
                    type="datetime-local"
                    name="dataHoraEncerramento"
                    style={{ padding: '8px', borderRadius: '6px', border: '1px solid #bdbdbd' }}
                  />
                </div>
              </div>

              <div className="w-full max-w-2xl flex flex-col" style={{ maxWidth: '100%' }}>
                <label>Tempo das fases do projeto (em dias)</label>
                <div className="flex flex-row gap-3">
                  <input type="number" min="0" name="fase_prototipo" placeholder="Protótipo" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #bdbdbd', width: '160px' }} />
                  <input type="number" min="0" name="fase_pre_serie_1" placeholder="Pré-série 1" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #bdbdbd', width: '160px' }} />
                  <input type="number" min="0" name="fase_pre_serie_2" placeholder="Pré-série 2" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #bdbdbd', width: '160px' }} />
                  <input type="number" min="0" name="fase_pre_serie_3" placeholder="Pré-série 3" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #bdbdbd', width: '160px' }} />
                </div>
              </div>

              <div className='terceira-fileira'>
                <div>
                  <label htmlFor="familias">Modelo do Veículo</label>
                  <select
                    id="familias"
                    className="js-example-basic-multiple"
                    name="familias"
                    multiple
                    style={{ width: '100%' }}
                  >
                    <option value="familia_mock_1">Família Mockada A</option>
                    <option value="familia_mock_2">Família Mockada B</option>
                    <option value="familia_mock_3">Família Mockada C</option>
                    <option value="familia_mock_4">Família Mockada D</option>
                  </select>
                </div>

                <div>
                  <label>Motores associados</label>
                  <select id="familias" className="js-example-basic-multiple" name="familias" multiple style={{ width: '100%' }}>
                    <option value="familia_mock_1">Família Mockada A</option>
                    <option value="familia_mock_2">Família Mockada B</option>
                    <option value="familia_mock_3">Família Mockada C</option>
                    <option value="familia_mock_4">Família Mockada D</option>
                  </select>
                </div>
              </div>

              <div className='quarta-fileira'>
                <div>
                  <label>Silindradas associadas</label>
                  <select id="familias" className="js-example-basic-multiple" name="familias" multiple style={{ width: '100%' }}>
                    <option value="familia_mock_1">Família Mockada A</option>
                    <option value="familia_mock_2">Família Mockada B</option>
                    <option value="familia_mock_3">Família Mockada C</option>
                    <option value="familia_mock_4">Família Mockada D</option>
                  </select>
                </div>

                <div>
                  <label>Potências associadas</label>
                  <select id="familias" className="js-example-basic-multiple" name="familias" multiple style={{ width: '100%' }}>
                    <option value="familia_mock_1">Família Mockada A</option>
                    <option value="familia_mock_2">Família Mockada B</option>
                    <option value="familia_mock_3">Família Mockada C</option>
                    <option value="familia_mock_4">Família Mockada D</option>
                  </select>
                </div>
              </div>

              <div className='quinta-fileira'>
                <div>
                  <label>Câmbios associados</label>
                  <select id="familias" className="js-example-basic-multiple" name="familias" multiple style={{ width: '100%' }}>
                    <option value="familia_mock_1">Família Mockada A</option>
                    <option value="familia_mock_2">Família Mockada B</option>
                    <option value="familia_mock_3">Família Mockada C</option>
                    <option value="familia_mock_4">Família Mockada D</option>
                  </select>
                </div>

                <div>
                  <label>Emissões associadas</label>
                  <select id="familias" className="js-example-basic-multiple" name="familias" multiple style={{ width: '100%' }}>
                    <option value="familia_mock_1">Família Mockada A</option>
                    <option value="familia_mock_2">Família Mockada B</option>
                    <option value="familia_mock_3">Família Mockada C</option>
                    <option value="familia_mock_4">Família Mockada D</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="button-row">
              <button className="button-criar-projeto" type="submit">
                Criar Projeto
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
