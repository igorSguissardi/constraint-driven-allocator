import { useState, useEffect } from "react";
import Layout from "./layout";
import ListContainerSemBotao from "./components/listcontainersembotao";
import styles from "../styles/editarVariaveis.module.css";
import { prototype } from "events";
import { type } from "os";

export default function Componentes() {
  const [year, setYear] = useState("");
  const [engines, setEngines] = useState([]);
  const [displacements, setDisplacements] = useState([]);
  const [powers, setPowers] = useState([]);
  const [exchanges, setExchanges] = useState([]);
  const [emissions, setEmissions] = useState([]);
  const [testTypes, setTestTypes] = useState([]);
  const [locations, setLocations] = useState([]);
  const [requiredTests, setRequiredTests] = useState([]);
  const [projectPhases, setProjectPhases] = useState({
    prototype: 0,
    preSeries1: 0,
    preSeries2: 0,
    preSeries3: 0
  });

  useEffect(() => {
    setYear(new Date().getFullYear());
    const fetchOptions = async () => {
      try {
        const [eng, displ, pow, exch, emis, types, locs, tests] = await Promise.all([
          fetch("http://localhost:3000/api/engines").then((res) => res.json()),
          fetch("http://localhost:3000/api/displacements").then((res) =>
            res.json()
          ),
          fetch("http://localhost:3000/api/powers").then((res) => res.json()),
          fetch("http://localhost:3000/api/exchanges").then((res) =>
            res.json()
          ),
          fetch("http://localhost:3000/api/emissions").then((res) =>
            res.json()
          ),
          //Novos requests fakes que poderão ser utilizados na integração
          fetch("http://localhost:3000/api/fake").then((res) =>
            res.json()
          ),
          fetch("http://localhost:3000/api/fake").then((res) =>
            res.json()
          ),
          fetch("http://localhost:3000/api/fake").then((res) =>
            res.json()
          ),
          //
        ]);
        setEngines(eng);
        setDisplacements(displ);
        setPowers(pow);
        setExchanges(exch);
        setEmissions(emis);
        //Variáveis para serem utilizadas na integração dessa página específica
        setTestTypes(types);
        setLocations(locs);
        setRequiredTests(tests);
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      }
    };

    fetchOptions();
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "name",
        family: "model",
        scheduleDate: new Date().toISOString(),
        endDate: new Date(
          new Date().getTime() + 7 * 24 * 60 * 60 * 1000
        ).toISOString(),
        phases: {
          prototype: 10,
          preSeries1: 20,
          preSeries2: 30,
          preSeries3: 40,
        },
        staus: "active",
        engines: engines.map((e) => e.id),
        emissions: emissions.map((e) => e.id),
        displacements: displacements.map((d) => d.id),
        powers: powers.map((p) => p.id),
        exchanges: exchanges.map((ex) => ex.id),
      }),
    });
  }, []);

  return (
    <Layout>
      <ListContainerSemBotao title="Editar Variáveis">
        <h1 className={styles.titulo}>Editar Variáveis</h1>
        <div className={styles.formContainer}>
          <form className={styles.formularioCriarProjeto}>
            <div className={styles.formFields}>
              <div className={styles.primeiraFileira}>
                <div>
                  <label>Tipo do Teste</label>
                  <select
                    className="js-example-basic-multiple"
                    style={{ width: "100%" }}
                  >
                    <option value="">Selecione um tipo de teste</option>
                    {testTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Local</label>
                  <select className="js-example-basic-multiple" style={{ width: "100%" }}>
                    <option value="">Selecione um local</option>
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.segundaFileira}>
                <div>
                  <label>Testes Requisitáveis</label>
                  <select className="js-example-basic-multiple" style={{ width: "100%" }}>
                    <option value="">Selecione os testes</option>
                    {requiredTests.map((test) => (
                      <option key={test.id} value={test.id}>
                        {test.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.wFull}>
                <label>Tempo máximo das fases do projeto (em dias)</label>
                <div className={styles.flexRow}>
                  <input
                    type="number"
                    min="0"
                    name="fase_prototipo"
                    placeholder="Protótipo"
                  />
                  <input
                    type="number"
                    min="0"
                    name="fase_pre_serie_1"
                    placeholder="Pré-série 1"
                  />
                  <input
                    type="number"
                    min="0"
                    name="fase_pre_serie_2"
                    placeholder="Pré-série 2"
                  />
                  <input
                    type="number"
                    min="0"
                    name="fase_pre_serie_3"
                    placeholder="Pré-série 3"
                  />
                </div>
              </div>

              <div className={styles.terceiraFileira}>
                <div>
                  <label>Motores associados</label>
                  <select
                    id="engines"
                    name="engines"
                    className={styles.selectField}
                  >
                    {engines.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Emissões associadas</label>
                  <select
                    id="emissions"
                    name="emissions"
                    className={styles.selectField}
                  >
                    {emissions.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.quartaFileira}>
                <div>
                  <label>Cilindradas associadas</label>
                  <select
                    id="displacements"
                    name="displacements"
                    className={styles.selectField}
                    size="6"
                  >
                    {displacements.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Potências associadas</label>
                  <select
                    id="powers"
                    name="powers"
                    className={styles.selectField}
                    size="6"
                  >
                    {powers.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.quintaFileira}>
                <div>
                  <label>Câmbios associados</label>
                  <select
                    id="exchanges"
                    name="exchanges"
                    className={styles.selectField}
                    size="6"
                  >
                    {exchanges.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.buttonRow}>
              <button className={styles.buttonCriarProjeto} type="submit">
                Criar Projeto (mudar)
              </button>
            </div>
          </form>
        </div>
      </ListContainerSemBotao>
    </Layout>
  );
}
