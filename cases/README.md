# Case Studies Técnicos - Mônica Ovando

Este diretório contém **case studies detalhados** dos principais projetos desenvolvidos em Email Marketing e Salesforce Marketing Cloud para o Grupo Boticário.

## 📁 Estrutura

```
cases/
├── vitrine-dinamica.html      # Sistema de recomendação personalizada
├── abandono-carrinho.html      # Automação de recuperação de carrinho
└── case-study.css              # Estilos compartilhados
```

## 🎯 Objetivo dos Case Studies

Estes cases foram criados para demonstrar:

1. **Expertise Técnica**: Código real (AMPscript, SQL, JavaScript) com dados mockados
2. **Arquitetura de Soluções**: Como estruturar projetos complexos no SFMC
3. **Resultados Mensuráveis**: KPIs e impacto no negócio
4. **Processo de Pensamento**: Decisões técnicas e otimizações realizadas

## 📊 Cases Disponíveis

### 1. Vitrine Dinâmica de Produtos
**Arquivo**: `vitrine-dinamica.html`

**O que mostra:**
- Sistema de recomendação baseado em 12+ variáveis
- Query SQL complexa com scoring algorithm
- AMPscript para renderização dinâmica de produtos
- Estrutura de Data Extensions otimizada
- Testes A/B e otimizações implementadas

**Destaques Técnicos:**
```ampscript
- Lookup de múltiplas Data Extensions
- Lógicas condicionais complexas
- Personalização por tier de cliente
- Renderização responsiva de grids
- UTM tracking automático
```

**Resultados:**
- +22% CTR
- +15% Conversão
- 4.2M emails/mês personalizados
- ROI de 680%

---

### 2. Jornada de Abandono de Carrinho
**Arquivo**: `abandono-carrinho.html`

**O que mostra:**
- Arquitetura completa de Journey Builder
- Fluxo com decision splits e Einstein scoring
- 3 emails personalizados por perfil de cliente
- Query SQL para tracking de conversões
- Template HTML/AMPscript responsivo

**Destaques Técnicos:**
```sql
- Entry Source via API Event
- Decision Splits baseados em comportamento
- Wait activities com timing otimizado
- Exit criteria inteligente
- Performance tracking automation
```

**Resultados:**
- 18% taxa de recuperação
- R$ 3.2M revenue recuperado
- 42% open rate médio
- ROI de 1,850%

---

## 🛠️ Dados Mockados

**IMPORTANTE**: Todos os dados sensíveis foram substituídos por dados mockados:

- ✅ **Estruturas de dados**: Reais (Data Extensions, campos, tipos)
- ✅ **Código**: Real (AMPscript, SQL, lógicas)
- ✅ **Arquitetura**: Real (Journey flow, automações)
- ❌ **Valores específicos**: Mockados (nomes de produtos, URLs, valores)
- ❌ **Credenciais**: Removidas (API keys, endpoints internos)

### Exemplo de Masking:

**Real** (não exibido):
```sql
SELECT * FROM BoticarioProduction.dbo.CustomerData_2024
WHERE Brand = 'Eudora' AND Region = 'Southeast'
```

**Mockado** (exibido):
```sql
SELECT * FROM Customers
WHERE PreferredCategory = 'perfume' AND State IN ('SP', 'RJ', 'MG')
```

## 🎨 Design dos Cases

Os case studies seguem um design consistente:

### Seções Principais:
1. **Hero**: Título, métricas principais, contexto
2. **Overview**: Problema, solução, features
3. **Implementação Técnica**: Código real comentado
4. **Testes & Otimizações**: A/B tests realizados
5. **Resultados**: KPIs e impacto
6. **Aprendizados**: Melhores práticas

### Elementos Visuais:
- 📊 Cards de métricas destacadas
- 💻 Blocos de código com syntax highlighting
- 🎯 Grids de features e serviços
- ✅ Badges de tecnologias utilizadas

## 📝 Como Usar

### Para Recrutadores/Clientes:
1. Navegue pelos cases para entender a profundidade técnica
2. Analise o código para avaliar expertise em SFMC
3. Veja os resultados para entender impacto no negócio
4. Confira os aprendizados para conhecer o processo de trabalho

### Para Desenvolvedores:
1. Use como referência de arquitetura SFMC
2. Aprenda patterns de AMPscript e SQL
3. Veja exemplos de Journey Builder complexos
4. Entenda estratégias de personalização em escala

### Para Copiar/Adaptar:
- Os códigos são exemplos reais que podem ser adaptados
- Data Extensions podem servir de template
- Queries SQL são otimizadas e production-ready
- Lógicas AMPscript seguem best practices

## 🔗 Tecnologias Demonstradas

### Salesforce Marketing Cloud:
- ✅ Email Studio
- ✅ Journey Builder
- ✅ Content Builder
- ✅ Automation Studio
- ✅ Contact Builder
- ✅ Einstein Engagement Scoring

### Linguagens/Ferramentas:
- ✅ AMPscript (lógicas complexas)
- ✅ SQL (queries otimizadas)
- ✅ HTML/CSS (templates responsivos)
- ✅ JavaScript (tracking e interatividade)
- ✅ API REST (integrações)

## 📚 Documentação Adicional

Cada case study inclui:

- **Diagrama de arquitetura** (em texto/código)
- **Estrutura de Data Extensions** completa
- **Código comentado** linha a linha quando necessário
- **Testes A/B** com hipóteses e resultados
- **Métricas de performance** detalhadas
- **Aprendizados** e melhores práticas

## 🚀 Próximos Cases (Em Desenvolvimento)

- [ ] Template System Multi-Brand
- [ ] Programa Win-Back Inteligente
- [ ] Black Friday Automation
- [ ] Testes A/B Sistemáticos
- [ ] Integração API com E-commerce

## 💡 Dicas para Entrevistas

Se você está usando estes cases em entrevistas:

1. **Prepare-se para explicar decisões técnicas**
   - Por que SQL automation vs AMPscript lookup?
   - Como você otimizou performance?
   - Trade-offs entre personalização e complexidade

2. **Conheça os números**
   - Memorize os KPIs principais
   - Entenda como foram calculados
   - Saiba explicar o ROI

3. **Fale sobre desafios**
   - Problemas encontrados
   - Como você debugou
   - O que você faria diferente hoje

4. **Demonstre pensamento estratégico**
   - Por que essas features?
   - Como alinha com objetivos de negócio?
   - Próximos passos de otimização

## 📧 Contato

Para dúvidas sobre os cases ou colaborações:

- **LinkedIn**: [/monicaovando](https://br.linkedin.com/in/monicaovando)
- **GitHub**: [@monicaovandodev](https://github.com/monicaovandodev)

---

**Nota**: Todos os códigos e estruturas apresentados respeitam NDAs e não expõem dados sensíveis ou proprietários. Os exemplos são baseados em projetos reais mas utilizam dados ficcionais para fins demonstrativos.

© 2025 Mônica Ovando - Portfolio Técnico de Email Marketing & SFMC
