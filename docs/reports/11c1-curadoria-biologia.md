# 11C.1 — Curadoria de Biologia do ENEM

A avaliação documental do lote de 28/12/2026 está concluída. Há aulas em **115 de 119 tópicos (96,6%)** e leituras nos quatro restantes. A suficiência audiovisual é prevista em 14 tópicos e parcial em 101. Nenhuma aula de Biologia teve reprodução ou revisão integral confirmada.

[Inventário por eixo, canal, professor e tópico](../../research/enem/11c1-materiais.md) · [Decisões em JSON](../../research/enem/11c1-decisoes.json) · [Pesquisa original](../../research/enem/11b-candidatas-biologia.json)

## Origem e integridade

O [PR #28](https://github.com/Nosremekk/vestibular-livre/pull/28) foi integrado à main em `ff217c0`. A [11C](11c-curadoria-biologia.md) já havia associado seis aulas de Química e sete leituras. Todos esses registros foram preservados. Os pareceres por tópico foram reavaliados em função do conjunto atual.

O arquivo recebido do mantenedor foi copiado sem reserialização. Tem 326.029 bytes e SHA-256 `75de6782eae9132cd4b4a7f8d1f9752a487d216f303d63a683fa8250184943c8`. O [esquema da 11A](../../research/enem/11a-candidatas.schema.json) coincide com o da revisão `ec2ae47`. A validação local usou o verificador de formato de datas do JSON Schema 2020-12. Para repetir em um ambiente com o pacote Python `jsonschema` já disponível, execute na raiz do projeto.

```sh
python3 - <<'PY'
import json
from pathlib import Path
from jsonschema import Draft202012Validator, FormatChecker

pasta = Path("research/enem")
esquema = json.loads((pasta / "11a-candidatas.schema.json").read_text(encoding="utf8"))
lote = json.loads((pasta / "11b-candidatas-biologia.json").read_text(encoding="utf8"))
Draft202012Validator.check_schema(esquema)
Draft202012Validator(esquema, format_checker=FormatChecker()).validate(lote)
PY
```

O [teste do lote](../../tests/curadoria-biologia.test.ts) confere hash, tamanho, IDs, URLs, tópicos e vínculos sem acessar o YouTube. O arquivo identifica 230 vídeos distintos, 234 vínculos, 119 tópicos e 95 tópicos com proposta de aula principal. Todos os registros têm canal, 145 têm professor nominal e nenhum informa capítulos. O hash vincula os pareceres ao arquivo recebido. A pesquisa externa documenta a publicação com os limites da indexação.

## Decisões

| Unidade | Avaliadas | Aprovadas para indicação | Rejeitadas no recorte | Pendentes |
|---|---:|---:|---:|---:|
| Publicações | 230 | 186 | 27 | 17 |
| Associações | 234 | 189 | 28 | 17 |

Das 189 associações novas, 92 são principais, 11 alternativas, 84 complementos e duas resoluções identificadas. As seis aulas anteriores acrescentam três principais e três complementos. Em 95 tópicos há uma principal, em 20 somente vídeos de apoio e em quatro somente leituras. A função de cada recurso foi decidida localmente. As 68 páginas com mais de uma aula oferecem **Mais aulas**.

- A sequência de transportes de membrana usa uma visão geral e duas aulas sobre os tipos de transporte. Na síntese proteica, o roteiro articula transcrição, tradução e código genético.
- Três vídeos têm dois vínculos cada. São os de respiração e fermentação (`5Iupgov7jY0`), tradução e código genético (`hkm2kFHJGpI`) e ciclos biogeoquímicos (`5IEdpm6TWtQ`). O panorama de botânica (`wHN_qohious`) ficou somente na comparação dos grupos. A identificação dos grupos não demonstra os ciclos reprodutivos.
- Nenhum ID do lote coincidia com o cadastro anterior. As seis aulas compartilhadas com Química cobrem glicídios, lipídios, proteínas, enzimas, fermentação e poluição. Outra indicação de fermentação do mesmo professor foi recusada por sobreposição didática.
- A rejeição pode indicar redundância ou desvio de foco. A pendência demanda evidência adicional, por exemplo sobre autonomia de episódios, profundidade universitária, terminologia científica ou segurança em saúde. As decisões individuais permanecem no inventário, inclusive quando nenhum vídeo entrou.
- Os títulos exibidos são rótulos funcionais em português. A busca pode ter traduzido títulos. As palavras da consulta não provam o escopo da aula. Os perfis docentes, as métricas de popularidade e o selo de canal não comprovam correção científica.

### Autoria e disponibilidade

O lote traz 74 canais distintos, dos quais 52 tiveram ao menos uma indicação aceita. Das 186 aprovadas, 124 trazem nome docente e 62 usam crédito do canal ou da instituição. A [distribuição por canal](../../research/enem/11c1-materiais.md#distribuição-por-canal) e a [distribuição por professor](../../research/enem/11c1-materiais.md#distribuição-por-professor) cobrem todas as candidatas sem somar duas vezes o mesmo vídeo.

| Canal | Avaliadas | Aprovadas |
|---|---:|---:|
| Guilherme Goulart | 36 | 32 |
| Biologia com Samuel Cunha | 35 | 32 |
| Paulo Jubilut | 24 | 22 |
| Curso Enem Gratuito | 19 | 19 |
| Descomplica | 18 | 12 |
| Kennedy Ramos | 4 | 4 |

Os 186 vídeos novos têm publicação `documentada-externamente`. Dos seis preservados, dois tinham a mesma origem e quatro já tinham confirmação documental institucional. A reprodução dos 192 segue pendente. Não houve acesso direto ao YouTube, confirmação independente de gratuidade, idioma falado, legendas ou acesso sem conta. A seleção é provisória e exige conferência humana. Não foram criadas marcações temporais ou incorporados players.

## Leituras e lacunas

Em 29/12/2026, conferimos trechos de oito novas leituras nas páginas originais. Elas geram nove associações. Somadas às sete anteriores, são 15 leituras em 14 tópicos. As fontes e os recortes estão vinculados no [inventário](../../research/enem/11c1-materiais.md).

| Tópico somente com leitura | Decisão |
|---|---|
| Bactérias e arqueias | A apresentação histórica de Berkeley explica a distinção molecular entre os grupos e também apoia filogenia. As duas aulas sobre Monera aguardam contextualização da classificação. |
| Transplantes e autoimunidade | Duas leituras do Ministério da Saúde diferenciam rejeição de enxerto e reação contra tecidos próprios. Aulas aguardam confirmação de nível e escopo. |
| Biogeografia | A seção da OpenStax traz exemplos de endemismo e fatores ambientais. Conferir a procedência e a profundidade das duas candidatas. |
| Primeiros socorros | Mantida a orientação do Ministério da Saúde sobre o SAMU. A webaula escolar aguarda revisão especializada. |

As demais adições tratam de cosmologia (UFRGS), aconselhamento genético (NHGRI), indicadores de recuperação ambiental (Ipea) e prevenção combinada (Ministério da Saúde). Os textos de Berkeley, OpenStax e NHGRI estão em inglês, como indicado nos links. Priorizar alternativas em português e revisão de nível para estudo autônomo. Materiais de saúde têm finalidade educacional.

Na próxima revisão, priorizar controles experimentais e história da Biologia, escalas de formação da Terra, exemplos de expressão gênica e diversidade populacional, ciclos de angiospermas, adaptações de invertebrados, bioética, transplantes, análise de indicadores e saúde coletiva. A leitura não eleva o parecer audiovisual.

## Estado do projeto

| Disciplina | Objetos mapeados | Eixos | Tópicos | Com vídeo | Vídeos distintos | Leituras | Prevista | Parcial | Prática com secundários |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Matemática | 33 | 14 | 61 | 61 | 181 | 0 | 54 | 7 | 220 |
| Física | 87 | 17 | 83 | 83 | 175 | 10 | 65 | 18 | 75 |
| Química | 102 | 19 | 92 | 90 | 132 | 20 | 24 | 66 | 71 |
| Biologia | 71 | 24 | 119 | 115 | 192 | 15 | 14 | 101 | 75 |
| Projeto, sem duplicação | 293 | 74 | 355 | 349 | 673 | 45 | 157 | 192 | 433 |

O total de vídeos únicos passou de 487 para 673 e o de leituras de 37 para 45. Um vídeo é compartilhado entre Física e Química e seis entre Química e Biologia. A soma dos filtros de questões inclui oito sobreposições. A comparação estrutural com `ff217c0` confirmou os 450 itens, 450 gabaritos, 17 listas, currículo e todos os materiais anteriores. A [classificação 11D](11d-questoes-biologia.md) e as [listas 11E](11e-listas-biologia.md) foram preservadas.

## Validação local

- `npm run verify` concluiu o diagnóstico Astro, 58 testes TypeScript, validação referencial e build. A suíte Python passou nos 34 testes. Os quatro scripts de auditoria curricular reconferiram a matriz oficial preservada localmente e os 293 objetos. Não houve nova consulta ao Inep.
- Os 119 HTMLs de tópicos têm exatamente os 195 vínculos de vídeo e 16 de leitura previstos. Conferimos a exibição da prioridade, presença de Mais aulas e links externos isolados em nova aba.
- No Chromium local, testamos por teclado cinco tópicos com vídeo, leitura ou ambos, progresso após recarregar, abertura de links em abas isoladas e texto a 200%. O ensaio usou destinos simulados para os links externos. O tamanho e o funcionamento dos controles foram preservados.
- O build permaneceu com 366 páginas e 397 arquivos públicos. A soma dos arquivos passou de 4.487.987 para 4.666.621 bytes. O pacote compactado passou de 236.269 para 247.880 bytes. `npm run pacote -- --distribuir` e `python -m deploy.conferir` passaram sem ajustes de limites. Não houve assinatura de release, implantação ou teste direto do timer da VPS.

Capturas locais de **Mais aulas** em [320 px](11c1/membrana-320.png), [390 px](11c1/membrana-390.png), [768 px](11c1/membrana-768.png) e [1440 px](11c1/membrana-1440.png). Veja também [somente leituras](11c1/compatibilidade-390.png) e [vídeos com leitura](11c1/filogenia-1440.png).

## Parecer

O currículo, os materiais iniciais e a prática de Biologia estão disponíveis para o MVP. Há base técnica para iniciar a auditoria curricular de História. A verificação audiovisual e a revisão dos 101 pareceres parciais devem prosseguir em paralelo, sem presumir que todos os objetivos de aprendizagem estejam atendidos. Nenhuma outra disciplina foi iniciada.
