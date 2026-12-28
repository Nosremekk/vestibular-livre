# 09B.1 — Complementação de Física

Base do PR #20 integrado à main em f7f6243. Consulta documental de 28/12/2026. [Decisões nos 83 tópicos](../../research/enem/09b1-topicos.md) e [origens dos novos vídeos](../../research/enem/09b1-fontes.json).

| Métrica de Física | 09B | 09B.1 |
|---|---:|---:|
| Vídeos únicos | 103 | 142 |
| Tópicos com vídeo | 70 | 78 (94,0%) |
| Suficiência audiovisual prevista | 44 | 61 |
| Parcial | 26 | 17 |
| Reprodução confirmada ou revisão integral | 0 | 0 |
| Leituras únicas | 0 | 10 |
| Tópicos com leitura | 0 | 12 (14,5%) |

Sete tópicos combinam formatos. Cinco contam apenas com leitura, cobrindo os dois tópicos de equilíbrio estático, Pascal, marés e blindagem. Ainda faltam a ligação com variações climáticas e o poder das pontas. Presença de algum material em 83 tópicos não garante suficiência. As 181 videoaulas de Matemática permanecem intactas.

## Evidências

- [Portal da OBMEP/IMPA](https://portaldaobmep.impa.br/index.php/modulo/index?a=2). Foram consultados 24 módulos. Selecionadas 38 aulas pelo professor ou programa, título, descrição e ID no controle de reprodução. O módulo 1071 combina modelo ideal, transformações, equação de estado e exercícios com unidades. Em Stevin o tubo acelerado é aprofundamento, após o experimento estático.
- [Currículo+ da Seduc-SP](https://curriculomais.educacao.sp.gov.br/Objeto/FichaTecnica/1101). A ficha de Colisões (teoria), do Me Salva!, explicita conservação, variação do momento e interações. Usado o ID de Visitar Objeto em HTTPS como alternativa.
- [Cronograma do professor Marquinhos](https://www.professormarquinhos.com.br/assets/files/cronograma-fisica-2024-prof-marquinhos.pdf). Identifica vídeos e duração, mas as entradas de Stevin e potência não trazem descrição individual suficiente. A [SBF](../../research/enem/09b-triagem.md) permanece em espera pelo mesmo limite. [Condutores](https://brasilescola.uol.com.br/videos/condutores-equilibrio-eletrostatico.htm) continua em espera pela imprecisão apontada em 09B. Preferimos o artigo específico de blindagem.
- Leitura de trechos públicos do Instituto de Física da UFRGS, Brasil Escola e Toda Matéria. O artigo sobre equilíbrio distingue ponto material de corpo extenso. O de Pascal inclui aplicações e exercícios. Os links estão no inventário por tópico.
- Física Total sem resposta HTTP, UNIVESP 403, Khan Academy com desafio de acesso. As páginas de Boaro, divulgação da USP e Sedu-ES não forneceram nova evidência suficiente para as lacunas. Sem consultas ao YouTube ou confirmação de reprodução, gratuidade no destino ou revisão integral. Verificar diretamente quando possível.

## Validação

41 testes TypeScript e 26 Python, build e pacote de 101.352 bytes aprovados. Chromium local nos tópicos de pressão, Pascal, gases e sistemas, com teclado nas seções expansíveis, links externos isolados e largura conferida também com fonte raiz a 150%. Capturas de pressão em [320](09b1/320.png), [390](09b1/390.png), [768](09b1/768.png) e [1440 px](09b1/1440.png). Sem cópias de mídia ou novas dependências.
